import * as jose from "jose";
import bcrypt from "bcryptjs";
import * as cookie from "cookie";
import { env } from "./lib/env";
import { Session } from "@contracts/constants";
import { Errors } from "@contracts/errors";
import { findUserByUsername } from "./queries/users";
import type { User } from "@db/schema";

const JWT_ALG = "HS256";
const SALT_ROUNDS = 12;

export type SessionPayload = {
  userId: number;
  username: string;
};

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

export async function verifyPassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function signSessionToken(
  payload: SessionPayload,
): Promise<string> {
  const secret = new TextEncoder().encode(env.appSecret);
  return new jose.SignJWT(payload as unknown as jose.JWTPayload)
    .setProtectedHeader({ alg: JWT_ALG })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret);
}

export async function verifySessionToken(
  token: string,
): Promise<SessionPayload | null> {
  if (!token) {
    console.warn("[session] No token provided for verification.");
    return null;
  }
  try {
    const secret = new TextEncoder().encode(env.appSecret);
    const { payload } = await jose.jwtVerify(token, secret, {
      algorithms: [JWT_ALG],
    });
    const { userId, username } = payload as unknown as SessionPayload;
    if (!userId || !username) {
      console.warn("[session] JWT payload missing required fields.");
      return null;
    }
    return { userId, username };
  } catch (error) {
    console.warn("[session] JWT verification failed:", error);
    return null;
  }
}

export async function authenticateRequest(headers: Headers): Promise<User> {
  const cookies = cookie.parse(headers.get("cookie") || "");
  const token = cookies[Session.cookieName];
  if (!token) {
    console.warn("[auth] No session cookie found in request.");
    throw Errors.forbidden("Invalid authentication token.");
  }
  const claim = await verifySessionToken(token);
  if (!claim) {
    throw Errors.forbidden("Invalid authentication token.");
  }
  const user = await findUserByUsername(claim.username);
  if (!user) {
    throw Errors.forbidden("User not found. Please re-login.");
  }
  return user;
}
