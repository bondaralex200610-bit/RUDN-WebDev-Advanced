## Decisions

- JWT хранится только в httpOnly cookie token.
- requireAuth определяет вошедшего пользователя перед middleware валидации.
- Автор создаваемой карточки берется из payload.sub.
- Решение о владельце принимается в сервисе.
- Контроллер только переводит deleted/forbidden/not_found в HTTP-статусы.
