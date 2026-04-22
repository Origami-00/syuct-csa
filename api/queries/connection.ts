import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import { env } from "../lib/env";
import * as schema from "@db/schema";
import * as relations from "@db/relations";

const fullSchema = { ...schema, ...relations };

const client = createClient({ url: env.databaseUrl });

export const db = drizzle(client, { schema: fullSchema });

// Keep getDb() for backward compat with existing code
export function getDb() {
  return db;
}
