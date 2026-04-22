import {
  sqliteTable,
  integer,
  text,
} from "drizzle-orm/sqlite-core";

// ── Auth (local users) ──────────────────────────────
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name"),
  email: text("email"),
  avatar: text("avatar"),
  role: text("role", { enum: ["user", "admin"] }).default("user").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull().$onUpdate(() => new Date()),
  lastSignInAt: integer("lastSignInAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ── Site Settings ───────────────────────────────────
export const siteSettings = sqliteTable("site_settings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  key: text("key").notNull().unique(),
  value: text("value"),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull().$onUpdate(() => new Date()),
});

export type SiteSetting = typeof siteSettings.$inferSelect;

// ── Core Members ────────────────────────────────────
export const members = sqliteTable("members", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  handle: text("handle").notNull().unique(),
  role: text("role").notNull(),
  specialty: text("specialty").notNull(),
  description: text("description"),
  color: text("color").default("#00E5FF").notNull(),
  avatar: text("avatar"),
  githubUrl: text("githubUrl"),
  email: text("email"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: text("is_active", { enum: ["yes", "no"] }).default("yes").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull().$onUpdate(() => new Date()),
});

export type Member = typeof members.$inferSelect;
export type InsertMember = typeof members.$inferInsert;

// ── Training Areas ──────────────────────────────────
export const trainingAreas = sqliteTable("training_areas", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description"),
  icon: text("icon").notNull(),
  color: text("color").default("#00E5FF").notNull(),
  tags: text("tags", { mode: "json" }).$type<string[]>(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: text("is_active", { enum: ["yes", "no"] }).default("yes").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull().$onUpdate(() => new Date()),
});

export type TrainingArea = typeof trainingAreas.$inferSelect;
export type InsertTrainingArea = typeof trainingAreas.$inferInsert;

// ── Tech Stack Items ────────────────────────────────
export const techStacks = sqliteTable("tech_stacks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description"),
  icon: text("icon").notNull(),
  color: text("color").default("#00E5FF").notNull(),
  tags: text("tags", { mode: "json" }).$type<string[]>(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isActive: text("is_active", { enum: ["yes", "no"] }).default("yes").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull().$onUpdate(() => new Date()),
});

export type TechStack = typeof techStacks.$inferSelect;
export type InsertTechStack = typeof techStacks.$inferInsert;

// ── Events / CTF Competitions ───────────────────────
export const events = sqliteTable("events", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description"),
  eventType: text("event_type", { enum: ["ctf", "training", "workshop", "seminar", "other"] })
    .default("other")
    .notNull(),
  eventDate: integer("event_date", { mode: "timestamp" }),
  location: text("location"),
  result: text("result"),
  imageUrl: text("image_url"),
  tags: text("tags", { mode: "json" }).$type<string[]>(),
  isActive: text("is_active", { enum: ["yes", "no"] }).default("yes").notNull(),
  createdAt: integer("createdAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp" }).$defaultFn(() => new Date()).notNull().$onUpdate(() => new Date()),
});

export type Event = typeof events.$inferSelect;
export type InsertEvent = typeof events.$inferInsert;
