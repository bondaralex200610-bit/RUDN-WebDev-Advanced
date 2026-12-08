## Why

На доске нельзя убрать ошибочно созданную или ненужную карточку.

## What Changes

- Добавить действие удаления на карточке.
- Отправлять запрос удаления на сервер.
- Обновлять кэш карточек после успешного удаления.

## Capabilities

### New Capabilities
- `card-delete`: удаление карточки с доски

### Modified Capabilities

## Impact

`client/src/components/BoardCard`, `client/src/components/BoardColumn`, `client/src/api/cards.ts`.
