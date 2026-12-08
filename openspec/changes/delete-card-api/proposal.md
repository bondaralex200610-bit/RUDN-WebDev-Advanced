## Why

Клиентские запросы удаления сейчас получают 404 от Express, а не удаляют карточку.

## What Changes

- Добавить маршрут `DELETE /cards/:id`.
- Вернуть 404 в JSON для несуществующей карточки.
- Добавить JSON-ответ для неизвестных маршрутов.
- Зарегистрировать обработчик непредвиденных ошибок с статусом 500.

## Capabilities

### New Capabilities
- `delete-card-api`: серверное удаление карточек

### Modified Capabilities

## Impact

`server/index.ts`.
