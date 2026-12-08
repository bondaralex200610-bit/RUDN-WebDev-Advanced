import bcrypt from "bcryptjs";
import * as usersRepository from "../repositories/users.repository.ts";
import { createToken } from "../token.ts";

export async function register(email: string, password: string) {
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await usersRepository.createUser(email, passwordHash);
  return user;
}

export async function login(email: string, password: string) {
  const record = await usersRepository.findByEmailWithHash(email);
  if (!record) return null;
  const matches = await bcrypt.compare(password, record.password_hash);
  if (!matches) return null;
  const user = { id: record.id, email: record.email, role: record.role };
  const token = createToken({ sub: String(record.id), role: record.role });
  return { token, user };
}
