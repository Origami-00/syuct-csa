import { authRouter } from "./auth-router";
import { createRouter, publicQuery } from "./middleware";
import { siteRouter } from "./site-router";
import { memberRouter } from "./member-router";
import { trainingRouter } from "./training-router";
import { techStackRouter } from "./techstack-router";
import { eventRouter } from "./event-router";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  site: siteRouter,
  member: memberRouter,
  training: trainingRouter,
  techStack: techStackRouter,
  event: eventRouter,
});

export type AppRouter = typeof appRouter;
