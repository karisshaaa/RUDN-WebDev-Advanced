# Design: Protect cards

## Решение

requireAuth читает cookie token, проверяет подпись и срок, кладёт { id, role } в req.user. 401 при отсутствии или негодности токена.

requireRole(role) возвращает middleware и проверяет req.user.role. 403 при несовпадении.

Владение проверяется в сервисе: findById, сравнение ownerId с userId, учёт роли moderator. Возвращает результат ok / not-found / forbidden, контроллер переводит в 204 / 404 / 403.

id пользователя берётся только из req.user. CURRENT_USER_ID удаляется.

Порядок в роуте: requireAuth перед валидацией и контроллером. GET /cards остаётся без requireAuth.
