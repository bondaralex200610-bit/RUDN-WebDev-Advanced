import type { NextFunction, Request, Response } from "express";

export function validateCredentials(req: Request, res: Response, next: NextFunction) {
  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  if (!email.includes("@") || password.length < 8) {
    res.status(400).json({ error: "Некорректные учетные данные" });
    return;
  }
  req.body = { email, password };
  next();
}
