import { pgTable, serial, jsonb, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const designsTable = pgTable("designs", {
  id: serial("id").primaryKey(),
  canvasFills: jsonb("canvas_fills").notNull().$type<Record<string, unknown>>(),
  ledColor: text("led_color").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertDesignSchema = createInsertSchema(designsTable, {
  canvasFills: z.record(z.string(), z.unknown()),
  ledColor: z.string().min(1),
}).omit({ id: true, createdAt: true });

export type InsertDesign = z.infer<typeof insertDesignSchema>;
export type Design = typeof designsTable.$inferSelect;
