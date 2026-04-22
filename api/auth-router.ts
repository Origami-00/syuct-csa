import * as cookie from "cookie";
import { z } from "zod";
import { Session } from "@contracts/constants";
import { getSessionCookieOptions } from "./lib/cookies";
import { createRouter, authedQuery, publicQuery } from "./middleware";
import {
  hashPassword,
  verifyPassword,
  signSessionToken,
} from "./auth-utils";
import { findUserByUsername, createUser, updateUserLastSignIn } from "./queries/users";

export const authRouter = createRouter({
  me: authedQuery.query((opts) => opts.ctx.user),

  login: publicQuery
    .input(
      z.object({
        username: z.string().min(1).max(100),
        password: z.string().min(1).max(255),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const user = await findUserByUsername(input.username);
      if (!user) {
        return { success: false, error: "用户名或密码错误" };
      }

      const valid = await verifyPassword(input.password, user.passwordHash);
      if (!valid) {
        return { success: false, error: "用户名或密码错误" };
      }

      await updateUserLastSignIn(user.username);

      const token = await signSessionToken({
        userId: user.id,
        username: user.username,
      });

      const opts = getSessionCookieOptions(ctx.req.headers);
      ctx.resHeaders.append(
        "set-cookie",
        cookie.serialize(Session.cookieName, token, {
          httpOnly: opts.httpOnly,
          path: opts.path,
          sameSite: opts.sameSite?.toLowerCase() as "lax" | "none" | "strict",
          secure: opts.secure,
          maxAge: Session.maxAgeMs / 1000,
        }),
      );

      return { success: true, user: { id: user.id, name: user.name, username: user.username, role: user.role } };
    }),

  register: publicQuery
    .input(
      z.object({
        username: z.string().min(3).max(100),
        password: z.string().min(6).max(255),
        name: z.string().min(1).max(255).optional(),
      }),
    )
    .mutation(async ({ input }) => {
      const existing = await findUserByUsername(input.username);
      if (existing) {
        return { success: false, error: "用户名已存在" };
      }

      const passwordHash = await hashPassword(input.password);
      await createUser({
        username: input.username,
        passwordHash,
        name: input.name || input.username,
      });

      return { success: true };
    }),

  logout: authedQuery.mutation(async ({ ctx }) => {
    const opts = getSessionCookieOptions(ctx.req.headers);
    ctx.resHeaders.append(
      "set-cookie",
      cookie.serialize(Session.cookieName, "", {
        httpOnly: opts.httpOnly,
        path: opts.path,
        sameSite: opts.sameSite?.toLowerCase() as "lax" | "none",
        secure: opts.secure,
        maxAge: 0,
      }),
    );
    return { success: true };
  }),
});
