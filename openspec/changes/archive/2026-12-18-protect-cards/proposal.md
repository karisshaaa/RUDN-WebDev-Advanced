# Proposal: Protect cards

## Why

Доска переехала в базу, у карточек есть владелец, но автором любой новой карточки становится один и тот же пользователь из константы CURRENT_USER_ID, а удалить карточку может любой, кто отправит запрос. Вход в приложение написан, но на карточки он никак не влияет.

## What Changes

- GET /cards остаётся открытым.
- Всё, что меняет данные, требует входа (401 без токена).
- Автор новой карточки берётся из токена, CURRENT_USER_ID убирается.
- Удалить карточку может владелец или модератор; чужая — 403.
- Несуществующая карточка — 404, негодный id — 400.
- Решение «кто пришёл» — middleware requireAuth; «его ли это» — сервис.

## Capabilities

### New Capabilities
- protect-cards: защита карточек входом, владельцем и ролью

### Modified Capabilities

## Impact

server/middleware/requireAuth.ts, server/middleware/requireRole.ts, server/types/express.d.ts, server/services/cards.service.ts, server/controllers/cards.controller.ts, server/routes/cards.routes.ts.
