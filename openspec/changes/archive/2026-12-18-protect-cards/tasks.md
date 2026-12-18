# Tasks: Protect cards

## 1. requireAuth
middleware/requireAuth.ts: читает req.cookies.token, readToken в try/catch, кладёт req.user, иначе 401. currentUser(req) бросает ошибку, если req.user нет.

## 2. Типы Request
server/types/express.d.ts: расширить Request полем user?: { id: number; role: Role }.

## 3. requireRole
middleware/requireRole.ts: фабрика middleware, проверяет req.user.role, иначе 403.

## 4. Сервис
cards.service.ts: create принимает userId; remove принимает userId и role, возвращает ok / not-found / forbidden. Убрать CURRENT_USER_ID.

## 5. Контроллер
cards.controller.ts: create берёт user из currentUser(req); remove берёт user, переводит результат сервиса в 204 / 404 / 403.

## 6. Роуты
cards.routes.ts: GET / без requireAuth; POST, PATCH, DELETE с requireAuth перед валидацией и контроллером.

## 7. Проверка
- [ ] GET /cards без входа → 200
- [ ] POST /cards без входа → 401
- [ ] после входа Анной создание работает, owner_id = id Анны
- [ ] CURRENT_USER_ID не находится поиском
- [ ] Анна удаляет карточку Бориса → 403, карточка в базе
- [ ] Борис (moderator) удаляет ту же карточку → 204
- [ ] DELETE /cards/999 → 404, /cards/abc → 400
- [ ] requireAuth перед валидацией и контроллером
