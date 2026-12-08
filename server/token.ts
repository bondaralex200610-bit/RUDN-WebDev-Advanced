import jwt from "jsonwebtoken";

export type AuthPayload = { sub: string; role: "user" | "moderator" };

export function createToken(payload: AuthPayload): string {
  return jwt.sign(payload, process.env.JWT_SECRET as string, { expiresIn: "2h" });
}

export function readToken(token: string): AuthPayload {
  return jwt.verify(token, process.env.JWT_SECRET as string) as AuthPayload;
}
