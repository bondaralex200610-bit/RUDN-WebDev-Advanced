process.loadEnvFile(".env.test");

if (!process.env.DATABASE_URL?.includes("kanban_test")) {
  throw new Error("Тесты разрешены только с базой kanban_test");
}
