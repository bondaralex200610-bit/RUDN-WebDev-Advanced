import type { Card } from "../types/card.ts";
import * as cardsRepository from "../repositories/cards.repository.ts";

export async function getCards(hideDone: boolean): Promise<Card[]> {
  return cardsRepository.findCards(hideDone);
}

export async function createCard(title: string, ownerId: number): Promise<Card> {
  return cardsRepository.createCard(title, ownerId);
}

export type DeleteCardResult = "deleted" | "not_found" | "forbidden";

export async function deleteCard(id: number, userId: number, role: "user" | "moderator"): Promise<DeleteCardResult> {
  const ownerId = await cardsRepository.findCardOwnerId(id);
  if (ownerId === null) return "not_found";
  if (role !== "moderator" && ownerId !== userId) return "forbidden";
  return (await cardsRepository.deleteCard(id)) ? "deleted" : "not_found";
}

export async function markCardDone(id: number, isDone: boolean): Promise<Card | null> {
  return cardsRepository.markCardDone(id, isDone);
}
