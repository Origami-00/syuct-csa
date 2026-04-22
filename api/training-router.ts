import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { trainingAreas } from "@db/schema";
import { eq, asc } from "drizzle-orm";

export const trainingRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(trainingAreas)
      .where(eq(trainingAreas.isActive, "yes"))
      .orderBy(asc(trainingAreas.sortOrder));
  }),

  get: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db
        .select()
        .from(trainingAreas)
        .where(eq(trainingAreas.id, input.id))
        .limit(1);
      return rows[0] ?? null;
    }),

  create: adminQuery
    .input(
      z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        icon: z.string().min(1),
        color: z.string().optional(),
        tags: z.array(z.string()).optional(),
        sortOrder: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(trainingAreas).values({
        ...input,
        color: input.color ?? "#00E5FF",
        sortOrder: input.sortOrder ?? 0,
      });
      return { id: Number(result[0].insertId) };
    }),

  update: adminQuery
    .input(
      z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        icon: z.string().optional(),
        color: z.string().optional(),
        tags: z.array(z.string()).optional(),
        sortOrder: z.number().optional(),
        isActive: z.enum(["yes", "no"]).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      const db = getDb();
      await db.update(trainingAreas).set(data).where(eq(trainingAreas.id, id));
      return { success: true };
    }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(trainingAreas).where(eq(trainingAreas.id, input.id));
      return { success: true };
    }),
});
