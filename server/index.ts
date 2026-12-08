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

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
