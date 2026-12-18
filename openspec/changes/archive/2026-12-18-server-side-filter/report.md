# Отчёт: server-side-filter (KAN-5)

**Ветка:** feature/server-side-filter

## Что сделано

- Сервер: параметр hideDone в GET /cards, условие WHERE is_done = $1 в репозитории.
- Контроллер: hideDone=true/false - фильтруем, иначе 400.
- Сервис: пробрасывает hideDone в репозиторий.
- Клиент: fetchCards(hideDone) шлёт ?hideDone=true, стор useBoardFiltersStore, чекбокс в BoardHeader, useEffect зависит от hideDone.
- Клиентский отбор убран: фильтрует база.
- Проверено: переключение фильтра даёт новый запрос, пустой результат возвращает 200 [], ?hideDone=maybe даёт 400, значение в SQL только через $1.

## Решение

Параметр hideDone: true означает скрыть выполненные (is_done = false), false или нет параметра означают все карточки. Без параметра WHERE в запрос не добавляется.
