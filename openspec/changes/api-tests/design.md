## Decisions

- Vitest использует setupFiles для загрузки `.env.test`.
- setup.ts останавливает прогон, если DATABASE_URL не содержит kanban_test.
- app.ts экспортирует Express-приложение, index.ts отвечает только за listen.
- beforeEach сбрасывает тестовую базу.
