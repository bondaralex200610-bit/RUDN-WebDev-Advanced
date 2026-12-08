import express, { type NextFunction, type Request, type Response } from "express";
import cookieParser from "cookie-parser";
import { cardsRouter } from "./routes/cards.routes.ts";
import { authRouter } from "./routes/auth.routes.ts";

export const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/cards", cardsRouter);
app.use("/auth", authRouter);

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: `Маршрут ${req.method} ${req.originalUrl} не найден` });
});

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (typeof error === "object" && error !== null && "type" in error && error.type === "entity.parse.failed") {
    res.status(400).json({ error: "Некорректный JSON в теле запроса" });
    return;
  }
  console.error(error);
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});
