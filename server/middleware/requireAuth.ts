import type { NextFunction, Request, Response } from "express";
import { readToken, type AuthPayload } from "../token.ts";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token;
  if (!token) {
    res.status(401).json({ error: "Требуется вход" });
    return;
  }
  try {
    res.locals.user = readToken(token) as AuthPayload;
    next();
  } catch {
    res.status(401).json({ error: "Требуется вход" });
  }
}
