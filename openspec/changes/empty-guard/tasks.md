# Tasks: Empty guard / защита от пустого названия

[x] ## Task 1: Добавить controlled input и state в NewCardForm

**Файлы:** `client/src/components/NewCardForm/NewCardForm.tsx`

- Импортировать `useState` из React
- Добавить state `const [title, setTitle] = useState("")`
- Вычисляемое свойство: `const isEmpty = title.trim().length === 0`
- Заменить `<input>` на controlled: `value={title}`, `onChange={(e) => setTitle(e.target.value)}`

**Проверка:** при вводе текст отображается, при очистке — поле пустое.

[ ] ## Task 2: Заменить кнопку на форму с onSubmit

**Файлы:** `client/src/components/NewCardForm/NewCardForm.tsx`

- Обернуть `<input>` + `<button>` в `<form className={styles.form} onSubmit={...}>`
- Убрать `type="button"` у кнопки, заменить на `type="submit"`
- Добавить обработчик:
  ```tsx
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEmpty) return;
    setTitle("");
  };
  ```

**Проверка:** нажатие Enter в поле отправляет форму (пока без коллбека), страница не перезагружается.

[ ] ## Task 3: Добавить prop onAdd и связать с App

**Файлы:** `client/src/components/NewCardForm/NewCardForm.tsx`, `client/src/App.tsx`

### NewCardForm.tsx
- Добавить prop: `props: { onAdd: (title: string) => void }`
- В `handleSubmit` вызвать `props.onAdd(title.trim())` перед сбросом поля

### App.tsx
- Импортировать `useState`
- Заменить `const cards` на `const [cards, setCards] = useState<Card[]>([...])`
- Добавить коллбек:
  ```tsx
  const handleAddCard = (title: string) => {
    setCards(prev => [...prev, { id: crypto.randomUUID(), title, isDone: false }]);
  };
  ```
- Передать: `<NewCardForm onAdd={handleAddCard} />`
- Передать: `<BoardColumn cards={cards} />`

**Проверка:** введённое название появляется в колонке как новая карточка, поле сбрасывается.

[ ] ## Task 4: Добавить disabled на кнопку при пустом поле

**Файлы:** `client/src/components/NewCardForm/NewCardForm.tsx`

- Добавить `disabled={isEmpty}` на `<button>`

**Проверка:** при открытии доски и вводе/очистке текста кнопка переключает состояние (opacity 0.5 / 1.0, cursor not-allowed / pointer).

[ ] ## Task 5: Проверить, что пустое название не создаёт карточку

**Файлы:** `client/src/components/NewCardForm/NewCardForm.tsx`

- Убедиться, что `if (isEmpty) return;` в `handleSubmit` блокирует создание
- Проверить сценарии: пустое поле, только пробелы — карточка не появляется
- Проверить: пробелы + текст → создаётся карточка с `trim()`-названием

**Проверка:** все три сценария из spec отрабатывают корректно.
