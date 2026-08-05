import { Router, type IRouter } from "express";
import { db, designsTable, insertDesignSchema } from "@workspace/db";

const router: IRouter = Router();

router.post("/designs", async (req, res) => {
  const parsed = insertDesignSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "Invalid design payload",
      details: parsed.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  try {
    const [row] = await db
      .insert(designsTable)
      .values(parsed.data)
      .returning({ id: designsTable.id });
    res.status(201).json({ id: row.id });
  } catch (err) {
    req.log.error({ err }, "Failed to save design");
    res.status(500).json({ error: "Failed to save design" });
  }
});

export default router;
