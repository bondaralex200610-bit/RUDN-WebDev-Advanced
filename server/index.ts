import express from "express";

const app = express();
const port = 3001;
app.use(express.json());

const cards = [
  { id: "1", title: "Спроектировать структуру доски", isDone: true, isUrgent: false },
  { id: "2", title: "Подключить доску к серверу", isDone: false, isUrgent: true },
  { id: "3", title: "Добавить фильтр выполненных карточек", isDone: false, isUrgent: false },
];

app.get("/cards", (_req, res) => {
  res.json(cards);
});

app.post("/cards", (req, res) => {
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
  if (!title) {
    res.status(400).json({ error: "Название карточки не должно быть пустым" });
    return;
  }

  const card = {
    id: String(cards.length + 1),
    title,
    isDone: false,
    isUrgent: Boolean(req.body.isUrgent),
  };
  cards.push(card);
  res.status(201).json(card);
});

app.delete("/cards/:id", (req, res) => {
  const index = cards.findIndex((card) => card.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  cards.splice(index, 1);
  res.status(204).send();
});

app.use((req, res) => {
  res.status(404).json({ error: `Маршрут ${req.method} ${req.originalUrl} не найден` });
});

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
