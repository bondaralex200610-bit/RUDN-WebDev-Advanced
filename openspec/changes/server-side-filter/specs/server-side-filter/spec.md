## Purpose

Описывает серверный фильтр выполненных карточек.

## ADDED Requirements

### Requirement: Параметр hideDone
Клиент SHALL передавать hideDone=true для запроса только невыполненных карточек.

#### Scenario: Фильтр включен
- **WHEN** запрос содержит hideDone=true
- **THEN** сервер получает из базы только карточки с is_done=false

#### Scenario: Параметр отсутствует
- **WHEN** параметр hideDone отсутствует
- **THEN** сервер возвращает все карточки без WHERE

#### Scenario: Негодное значение
- **WHEN** hideDone принимает иное значение кроме true или false
- **THEN** сервер отвечает 400
