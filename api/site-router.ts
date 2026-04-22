import { z } from "zod";
import { createRouter, publicQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { siteSettings } from "@db/schema";
import { eq } from "drizzle-orm";

export const siteRouter = createRouter({
  // Get all settings as a key-value map
  list: publicQuery.query(async () => {
    const db = getDb();
    const rows = await db.select().from(siteSettings);
    const settings: Record<string, string | null> = {};
    for (const row of rows) {
      settings[row.key] = row.value;
    }
    return settings;
  }),

  // Get a single setting by key
  get: publicQuery
    .input(z.object({ key: z.string() }))
    .query(async ({ input }) => {
      const db = getDb();
      const rows = await db
        .select()
        .from(siteSettings)
        .where(eq(siteSettings.key, input.key))
        .limit(1);
      return rows[0]?.value ?? null;
    }),

  // Update a setting (admin only)
  update: adminQuery
    .input(
      z.object({
        key: z.string(),
        value: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(siteSettings)
        .set({ value: input.value })
        .where(eq(siteSettings.key, input.key));
      return { success: true };
    }),

  // Update multiple settings at once (admin only)
  updateMany: adminQuery
    .input(z.record(z.string(), z.string().nullable()))
    .mutation(async ({ input }) => {
      const db = getDb();
      for (const [key, value] of Object.entries(input)) {
        await db
          .update(siteSettings)
          .set({ value: value ?? "" })
          .where(eq(siteSettings.key, key));
      }
      return { success: true };
    }),
});
