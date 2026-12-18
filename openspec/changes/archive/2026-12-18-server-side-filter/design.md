# Design: Server-side filter

## Решение

Параметр hideDone: true — скрыть выполненные, false/нет — все.

Контроллер читает req.query.hideDone:
- undefined — не фильтруем
- "true" — true
- "false" — false
- иначе — 400

Сервис пересылает hideDone в репозиторий.

Репозиторий собирает WHERE через conditions и values, значение только через $1.

Клиент: fetchCards(hideDone) добавляет ?hideDone=true, ключ useQuery включает hideDone, клиентский отбор убрать.
