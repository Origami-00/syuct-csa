import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { members } from "@db/schema";
import { eq, asc } from "drizzle-orm";

export const memberRouter = createRouter({
  // List all active members
  list: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(members)
      .where(eq(members.isActive, "yes"))
      .orderBy(asc(members.sortOrder));
  }),

  // Get single member by id
  get: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db
        .select()
        .from(members)
        .where(eq(members.id, input.id))
        .limit(1);
      return rows[0] ?? null;
    }),

  // Create member (admin only)
  create: adminQuery
    .input(
      z.object({
        name: z.string().min(1),
        handle: z.string().min(1),
        role: z.string().min(1),
        specialty: z.string().min(1),
        description: z.string().optional(),
        color: z.string().optional(),
        email: z.string().optional(),
        githubUrl: z.string().optional(),
        sortOrder: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(members).values({
        ...input,
        color: input.color ?? "#00E5FF",
        sortOrder: input.sortOrder ?? 0,
      });
      return { id: Number(result[0].insertId) };
    }),

  // Update member (admin only)
  update: adminQuery
    .input(
      z.object({
        id: z.number(),
        name: z.string().optional(),
        handle: z.string().optional(),
        role: z.string().optional(),
        specialty: z.string().optional(),
        description: z.string().optional(),
        color: z.string().optional(),
        email: z.string().optional(),
        githubUrl: z.string().optional(),
        sortOrder: z.number().optional(),
        isActive: z.enum(["yes", "no"]).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      const db = getDb();
      await db.update(members).set(data).where(eq(members.id, id));
      return { success: true };
    }),

  // Delete member (admin only)
  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(members).where(eq(members.id, input.id));
      return { success: true };
    }),
});
