import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { events } from "@db/schema";
import { eq, desc } from "drizzle-orm";

export const eventRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(events)
      .where(eq(events.isActive, "yes"))
      .orderBy(desc(events.eventDate));
  }),

  get: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db
        .select()
        .from(events)
        .where(eq(events.id, input.id))
        .limit(1);
      return rows[0] ?? null;
    }),

  create: adminQuery
    .input(
      z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        eventType: z.enum(["ctf", "training", "workshop", "seminar", "other"]).optional(),
        eventDate: z.string().optional(),
        location: z.string().optional(),
        result: z.string().optional(),
        imageUrl: z.string().optional(),
        tags: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const data = {
        ...input,
        eventType: input.eventType ?? "other",
        eventDate: input.eventDate ? new Date(input.eventDate) : null,
      };
      const result = await db.insert(events).values(data);
      return { id: Number(result[0].insertId) };
    }),

  update: adminQuery
    .input(
      z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        eventType: z.enum(["ctf", "training", "workshop", "seminar", "other"]).optional(),
        eventDate: z.string().optional(),
        location: z.string().optional(),
        result: z.string().optional(),
        imageUrl: z.string().optional(),
        tags: z.array(z.string()).optional(),
        isActive: z.enum(["yes", "no"]).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, eventDate, ...data } = input;
      const db = getDb();
      const updateData: Record<string, unknown> = { ...data };
      if (eventDate !== undefined) {
        updateData.eventDate = eventDate ? new Date(eventDate) : null;
      }
      await db.update(events).set(updateData).where(eq(events.id, id));
      return { success: true };
    }),

  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(events).where(eq(events.id, input.id));
      return { success: true };
    }),
});
