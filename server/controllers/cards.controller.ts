import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";

export async function getCards(_req: Request, res: Response) {
  const rawHideDone = _req.query.hideDone;
  if (rawHideDone !== undefined && rawHideDone !== "true" && rawHideDone !== "false") {
    res.status(400).json({ error: "Параметр hideDone должен быть true или false" });
    return;
  }
  res.json(await cardsService.getCards(rawHideDone === "true"));
}

export async function createCard(req: Request, res: Response) {
  const user = res.locals.user as { sub: string };
  res.status(201).json(await cardsService.createCard(req.body.title, Number(user.sub)));
}

export async function deleteCard(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: "Негодный идентификатор карточки" });
    return;
  }
  const user = res.locals.user as { sub: string; role: "user" | "moderator" };
  const result = await cardsService.deleteCard(id, Number(user.sub), user.role);
  if (result === "not_found") {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  if (result === "forbidden") {
    res.status(403).json({ error: "Недостаточно прав" });
    return;
  }
  res.status(204).send();
}

export async function markCardDone(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: "Негодный идентификатор карточки" });
    return;
  }
  const card = await cardsService.markCardDone(id, req.body.isDone);
  if (!card) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  res.json(card);
}
