# spec: board-card-count

## Requirement

BoardHeader MUST display the number of **incomplete** cards (where `isDone` is `false`) next to the board title.

Completed cards (`isDone: true`) MUST NOT be included in the count.

### Scenario: no incomplete cards

- **GIVEN** the `cards` array contains only cards with `isDone: true`
- **WHEN** `App` renders `BoardHeader` with `cardCount={0}`
- **THEN** the header displays `Канбан-доска (0)`

### Scenario: some incomplete cards

- **GIVEN** the `cards` array has 3 cards with `isDone: false` and 1 card with `isDone: true`
- **WHEN** `App` renders `BoardHeader` with `cardCount={3}`
- **THEN** the header displays `Канбан-доска (3)`

### Scenario: count updates

- **WHEN** the `cards` array in `App` changes
- **THEN** `BoardHeader` re-renders with the new count of incomplete cards

## Delta: modify BoardHeader.tsx

### Modify `client/src/components/BoardHeader/BoardHeader.tsx`

```diff
  import styles from "./BoardHeader.module.css";

- export function BoardHeader() {
+ type Props = {
+   cardCount: number;
+ };
+
+ export function BoardHeader(props: Props) {
    return (
      <header className={styles.header}>
-       <h1 className={styles.title}>Канбан-доска</h1>
+       <h1 className={styles.title}>
+         Канбан-доска
+         <span className={styles.counter}>({props.cardCount})</span>
+       </h1>
        <div className={styles.controls}>
          {/* Место для будущих элементов управления: фильтры, профиль пользователя */}
        </div>
      </header>
    );
  }
```

## Delta: modify BoardHeader.module.css

### Modify `client/src/components/BoardHeader/BoardHeader.module.css`

```diff
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    padding: 12px 24px;
  }

  .title {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
  }

+ .counter {
+   margin-left: 8px;
+   font-size: 14px;
+   color: var(--text-secondary);
+   font-weight: 400;
+ }

  .controls {
    display: flex;
    align-items: center;
    gap: 12px;
  }
```

## Delta: modify App.tsx

### Modify `client/src/App.tsx`

```diff
  import { BoardHeader } from "./components/BoardHeader/BoardHeader";
  import { BoardColumn } from "./components/BoardColumn/BoardColumn";
  import { NewCardForm } from "./components/NewCardForm/NewCardForm";
  import styles from "./App.module.css";
  import type {Card} from "./types/card";

  const cards: Card[] = [{
    id: '1',
    title: "Первая карточка",
    isDone: false
  },
  {
    id: '2',
    title: "Вторая карточка",
    isDone: false
  },
 {
  id: '3',
  title: "Третья карточка",
  isDone: false
 },
 {
    id: '4',
    title: "Четвертая карточка",
    isDone: true
  },
  ];

  function App() {
+   const incompleteCount = cards.filter(c => !c.isDone).length;
    return (
      <div className={styles.app}>
-       <BoardHeader />
+       <BoardHeader cardCount={incompleteCount} />
        <main className={styles.board}>
          <NewCardForm />
          <div className={styles.columns}>
            <BoardColumn cards={cards}/>
          </div>
        </main>
      </div>
    );
  }

  export default App;
```
