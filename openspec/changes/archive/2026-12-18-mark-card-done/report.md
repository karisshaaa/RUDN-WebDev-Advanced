# Отчёт: mark-card-done (KAN-4)

**Ветка:** feature/mark-card-done

## Что сделано

- Сервер: `PATCH /cards/:id/done`, тело `{ "isDone": boolean }`.
- Валидация `isDone` в middleware `validateIsDone` → 400, если не boolean.
- Сервис `setDone(id, isDone)` возвращает карточку или `null`, без `req`/`res`/`status`.
- Контроллер `markDone`: если `null` — 404, иначе 200 и карточка.
- Клиент: `markCardDone` в `api/cards.ts`, чекбокс на `BoardCard`, обработчик в `App.tsx`.
- Проверила: отметка ставится и снимается, после F5 сохраняется; curl даёт 400 и 404.

## Решение по эндпоинту

Выбрала `PATCH /cards/:id/done`, потому что меняется одно поле (`isDone`), а не вся карточка. Адрес `/done` явно говорит, что именно меняется. Тело `{ "isDone": boolean }` — один эндпоинт и на установку, и на снятие.

## Что осталось

Нет.
