import { pool } from "../db/pool.ts";
import type { Card } from "../types/card.ts";

type CardRow = {
  id: number;
  title: string;
  is_done: boolean;
  is_urgent: boolean;
};

function toCard(row: CardRow): Card {
  return {
    id: String(row.id),
    title: row.title,
    isDone: row.is_done,
    isUrgent: row.is_urgent,
  };
}

export async function findCards(hideDone: boolean): Promise<Card[]> {
  const text = hideDone
    ? "SELECT id, title, is_done, is_urgent FROM cards WHERE is_done = FALSE ORDER BY id"
    : "SELECT id, title, is_done, is_urgent FROM cards ORDER BY id";
  const result = await pool.query<CardRow>(text);
  return result.rows.map(toCard);
}

export async function createCard(title: string, ownerId: number): Promise<Card> {
  const result = await pool.query<CardRow>(
    "INSERT INTO cards (title, owner_id) VALUES ($1, $2) RETURNING id, title, is_done, is_urgent",
    [title, ownerId],
  );
  return toCard(result.rows[0]);
}

export async function deleteCard(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM cards WHERE id = $1", [id]);
  return (result.rowCount ?? 0) > 0;
}

export async function findCardOwnerId(id: number): Promise<number | null> {
  const result = await pool.query<{ owner_id: number }>(
    "SELECT owner_id FROM cards WHERE id = $1",
    [id],
  );
  return result.rows[0]?.owner_id ?? null;
}

export async function markCardDone(id: number, isDone: boolean): Promise<Card | null> {
  const result = await pool.query<CardRow>(
    "UPDATE cards SET is_done = $2 WHERE id = $1 RETURNING id, title, is_done, is_urgent",
    [id, isDone],
  );
  return result.rows[0] ? toCard(result.rows[0]) : null;
}
