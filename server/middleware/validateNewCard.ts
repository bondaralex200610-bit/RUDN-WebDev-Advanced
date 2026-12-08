import type { NextFunction, Request, Response } from "express";

export function validateNewCard(req: Request, res: Response, next: NextFunction) {
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
  if (!title) {
    res.status(400).json({ error: "Название карточки не должно быть пустым" });
    return;
  }
  req.body = { ...req.body, title };
  next();
}

export function validateCardDone(req: Request, res: Response, next: NextFunction) {
  if (typeof req.body?.isDone !== "boolean") {
    res.status(400).json({ error: "Поле isDone должно быть булевым" });
    return;
  }
  next();
}
