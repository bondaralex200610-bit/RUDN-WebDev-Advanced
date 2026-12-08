import { app } from "./app.ts";

const port = process.env.PORT ? Number(process.env.PORT) : 3001;

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
