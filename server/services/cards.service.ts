import type { Card } from "../types/card.ts";
import * as cardsRepository from "../repositories/cards.repository.ts";

// Temporarily, until authentication: all cards are created by one user.
const CURRENT_USER_ID = 1;

export async function getCards(hideDone: boolean): Promise<Card[]> {
  return cardsRepository.findCards(hideDone);
}

export async function createCard(title: string): Promise<Card> {
  return cardsRepository.createCard(title, CURRENT_USER_ID);
}

export async function deleteCard(id: number): Promise<boolean> {
  return cardsRepository.deleteCard(id);
}

export async function markCardDone(id: number, isDone: boolean): Promise<Card | null> {
  return cardsRepository.markCardDone(id, isDone);
}
