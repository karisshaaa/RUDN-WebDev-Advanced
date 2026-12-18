# Tasks: Server-side filter

## 1. Репозиторий
findAll(hideDone?: boolean) — собрать conditions и values, WHERE только если есть условия, значение через $1.

## 2. Сервис
getAllCards(hideDone?: boolean) → cardsRepository.findAll(hideDone).

## 3. Контроллер
req.query.hideDone: undefined/true/false/иначе 400.

## 4. Клиент
fetchCards(hideDone) — ?hideDone=true, ключ useQuery, убрать клиентский отбор.

## 5. Проверка
- [ ] ?hideDone=true → только невыполненные
- [ ] без параметра → все
- [ ] ?hideDone=maybe → 400
- [ ] все выполнены + фильтр → 200 []
- [ ] в SQL нет ${ со значением пользователя
- [ ] SELECT только в repositories/
