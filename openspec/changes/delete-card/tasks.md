# Tasks: Delete card / удаление карточки

## 1. Добавить API-функцию deleteCard

**Файлы:** `client/src/api/cards.ts`

- Добавить функцию `deleteCard(id: string): Promise<void>` по образцу `createCard`:
  ```tsx
  export async function deleteCard(id: string): Promise<void> {
    const response = await fetch(`/api/cards?id=${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Не удалось удалить карточку");
  }
  ```
- Сервер возвращает 204 No Content при успехе — тело ответа не парсится.

**Проверка:** функция экспортируется, принимает строку id, возвращает `Promise<void>`.

## 2. Добавить handleDeleteCard в App.tsx

**Файлы:** `client/src/App.tsx`

- Импортировать `deleteCard` из `../api/cards`
- Добавить коллбек:
  ```tsx
  const handleDeleteCard = async (id: string) => {
    const confirmed = window.confirm("Вы уверены, что хотите удалить эту карточку?");
    if (!confirmed) return;

    setCards(prev => prev.filter(card => card.id !== id));

    try {
      await deleteCard(id);
    } catch {
      alert("Не удалось удалить карточку");
    }
  };
  ```
- Передать `onDelete={handleDeleteCard}` в `<BoardColumn />`.

**Проверка:** при клике на кнопку удаления в дочернем компоненте вызывается `window.confirm`, при подтверждении — карточка исчезает из UI.

## 3. Передать onDelete через BoardColumn

**Файлы:** `client/src/components/BoardColumn/BoardColumn.tsx`

- Добавить prop: `onDelete?: (id: string) => void`
- Передать `onDelete` каждому `<BoardCard />` вместе с `card.id`:
  ```tsx
  <BoardCard title={card.title} isDone={card.isDone} id={card.id} onDelete={onDelete} />
  ```

**Проверка:** TypeScript не ругается на новые пропсы, `onDelete` доходит до BoardCard.

## 4. Добавить кнопку удаления в BoardCard

**Файлы:** `client/src/components/BoardCard/BoardCard.tsx`

- Добавить в props: `id: string`, `onDelete?: (id: string) => void`
- Добавить кнопку удаления в JSX:
  ```tsx
  <button className={styles.deleteBtn} onClick={() => onDelete?.(id)}>×</button>
  ```
- Добавить CSS-класс `.deleteBtn` в `BoardCard.module.css` (position absolute, правый верхний угол, минимальный размер).

**Проверка:** на каждой карточке отображается кнопка «×» в правом верхнем углу.

## 5. Проверить все сценарии из спеки

**Файлы:** все затронутые

Проверить каждый сценарий из `specs/delete-card/spec.md`:

- [ ] **Кнопка удаления отображается** — на каждой карточке есть кнопка
- [ ] **Подтверждение: ОК** — `window.confirm` появляется, при нажатии «ОК» карточка удаляется из UI и отправляется `DELETE /api/cards?id=<id>`
- [ ] **Подтверждение: Отмена** — `window.confirm` появляется, при нажатии «Отмена» карточка остаётся, запрос не отправляется
- [ ] **ID в query-параметре** — запрос имеет вид `DELETE /api/cards?id=abc-123`
- [ ] **Сервер возвращает 404** — карточка остаётся, показывается alert с ошибкой
- [ ] **Сервер возвращает другую ошибку** — карточка остаётся, показывается alert с ошибкой

**Проверка:** все 6 сценариев отработаны вручную, ошибок в консоли нет.
