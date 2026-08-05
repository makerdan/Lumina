import { Router, type IRouter, type Request, type Response } from "express";
import OpenAI from "openai";
import { poe, checkPoeKey, DEFAULT_POE_MODEL } from "../lib/poe";
import { logger } from "../lib/logger";

const poeRouter: IRouter = Router();

function poeErrorResponse(res: Response, err: unknown): void {
  if (err instanceof OpenAI.APIError) {
    const status = err.status ?? 502;
    let message = err.message;
    if (status === 401 || status === 403) {
      message =
        "Poe API key is missing or invalid. Set the POE_API_KEY secret and restart the server.";
    } else if (status === 402) {
      message = "Poe quota exceeded. Upgrade your Poe subscription or wait for the quota to reset.";
    } else if (status === 404) {
      message =
        "Model not found. Poe model IDs are PascalCase (e.g. Claude-Sonnet-4.6); check GET /api/models for the live list.";
    }
    res.status(status).json({ error: { status, message } });
    return;
  }
  logger.error({ err }, "Unexpected Poe error");
  res.status(502).json({ error: { status: 502, message: "Upstream Poe request failed." } });
}

// GET /api/models — live Poe model IDs
poeRouter.get("/models", async (_req: Request, res: Response) => {
  try {
    const page = await poe.models.list();
    res.json({ models: page.data.map((m) => m.id) });
  } catch (err) {
    poeErrorResponse(res, err);
  }
});

// GET /api/poe/key-status — fail-open key health check
poeRouter.get("/poe/key-status", async (_req: Request, res: Response) => {
  if (!process.env.POE_API_KEY) {
    res.json({ status: "rejected", detail: "POE_API_KEY secret is not set." });
    return;
  }
  const status = await checkPoeKey();
  res.json({ status });
});

// POST /api/chat — Poe chat completion (streaming SSE or JSON)
poeRouter.post("/chat", async (req: Request, res: Response) => {
  const { messages, model = DEFAULT_POE_MODEL, stream = false, max_tokens } = req.body ?? {};

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({
      error: { status: 400, message: "Body must include a non-empty 'messages' array." },
    });
    return;
  }

  if (!stream) {
    try {
      const response = await poe.chat.completions.create({
        model,
        messages,
        ...(max_tokens ? { max_tokens } : {}),
      });
      res.json({
        model: response.model,
        content: response.choices[0]?.message?.content ?? "",
        usage: response.usage,
      });
    } catch (err) {
      poeErrorResponse(res, err);
    }
    return;
  }

  // Streaming (SSE)
  let headersSent = false;
  try {
    const completion = await poe.chat.completions.create({
      model,
      messages,
      stream: true,
      ...(max_tokens ? { max_tokens } : {}),
    });

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    headersSent = true;

    for await (const chunk of completion) {
      const delta = chunk.choices[0]?.delta?.content ?? "";
      if (delta) res.write(`data: ${JSON.stringify({ delta })}\n\n`);
    }
    res.write("data: [DONE]\n\n");
  } catch (err) {
    if (!headersSent) {
      poeErrorResponse(res, err);
      return;
    }
    logger.error({ err }, "Poe stream failed mid-flight");
    res.write(`data: ${JSON.stringify({ error: "Stream failed" })}\n\n`);
    res.write("data: [DONE]\n\n");
  } finally {
    if (headersSent) res.end();
  }
});

export default poeRouter;
