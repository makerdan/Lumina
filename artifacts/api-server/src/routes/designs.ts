import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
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

router.get("/designs", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(designsTable)
      .orderBy(designsTable.createdAt);
    res.json(rows);
  } catch (err) {
    req.log.error({ err }, "Failed to list designs");
    res.status(500).json({ error: "Failed to list designs" });
  }
});

router.get("/designs/:id", async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Design ID must be a number" });
    return;
  }

  try {
    const [row] = await db
      .select()
      .from(designsTable)
      .where(eq(designsTable.id, id))
      .limit(1);

    if (!row) {
      res.status(404).json({ error: `Design ${id} not found` });
      return;
    }

    res.json(row);
  } catch (err) {
    req.log.error({ err }, "Failed to fetch design");
    res.status(500).json({ error: "Failed to fetch design" });
  }
});

export default router;
