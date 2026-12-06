# Proposal: Счётчик невыполненных карточек рядом с названием доски

## Цель

Отображать количество **невыполненных** карточек (`isDone: false`) рядом с названием доски в компоненте `BoardHeader`.

Выполненные карточки (`isDone: true`) в счётчик не включаются.

## Текущее состояние

- `BoardHeader` — статичный компонент без props, заголовок жёстко задан как `"Канбан-доска"`.
- Данные карточек хранятся в `App.tsx` как локальный массив `cards: Card[]`.
- `BoardHeader` не получает никаких данных от родителя.

## Предложение

### 1. Фильтрация и передача счётчика в BoardHeader

`App.tsx` фильтрует карточки по `isDone` и передаёт количество невыполненных через prop:

```tsx
const incompleteCount = cards.filter(c => !c.isDone).length;
<BoardHeader cardCount={incompleteCount} />
```

### 2. Изменение BoardHeader

Компонент принимает `cardCount: number` и отображает его рядом с заголовком:

```tsx
export function BoardHeader(props: { cardCount: number }) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>
        Канбан-доска
        <span className={styles.counter}>({props.cardCount})</span>
      </h1>
      <div className={styles.controls} />
    </header>
  );
}
```

### 3. Стилизация

Добавить CSS-класс `.counter` в `BoardHeader.module.css`:

```css
.counter {
  margin-left: 8px;
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 400;
}
```

### 4. Формат отображения

Счётчик отображается в круглых скобках рядом с названием:

```
Канбан-доска (3)
```

Пример: массив из 4 карточек (3 с `isDone: false`, 1 с `isDone: true`) → отображается `(3)`.

## Что не входит в это изменение

- Счётчики по колонкам (BoardColumn)
- Динамическое обновление через state (сейчас карточки — константа)
- Учёт `isUrgent`
- Реализация формы добавления карточек

## Файлы для изменения

| Файл | Изменение |
|------|-----------|
| `client/src/components/BoardHeader/BoardHeader.tsx` | Добавить prop `cardCount`, отрисовать счётчик |
| `client/src/components/BoardHeader/BoardHeader.module.css` | Добавить стиль `.counter` |
| `client/src/App.tsx` | Фильтровать карточки по `isDone`, передать `cardCount={incompleteCount}` |
