import { pool } from "../db/pool.ts";

export type User = { id: number; email: string; role: "user" | "moderator" };

export async function createUser(email: string, passwordHash: string): Promise<User | null> {
  try {
    const result = await pool.query<User>(
      "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, role",
      [email, passwordHash],
    );
    return result.rows[0];
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") {
      return null;
    }
    throw error;
  }
}

export async function findByEmailWithHash(email: string) {
  const result = await pool.query<{
    id: number;
    email: string;
    role: "user" | "moderator";
    password_hash: string;
  }>(
    "SELECT id, email, role, password_hash FROM users WHERE email = $1",
    [email],
  );
  return result.rows[0] ?? null;
}
