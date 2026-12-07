# Design: Empty guard / защита от пустого названия

## Контекст

Текущий `NewCardForm` — заглушка: `<input>` без `value`/`onChange`, кнопка `type="button"` без `onClick`, форма не связана с `App` вообще. `App.tsx` хранит `cards` как обычный `const`-массив.

## Принятое решение

### Controlled input + state в NewCardForm

Компонент получает `onAdd` как prop-коллбек. Внутри — `useState<string>` для текста поля.

```tsx
export function NewCardForm(props: { onAdd: (title: string) => void }) {
  const [title, setTitle] = useState("");

  const isEmpty = title.trim().length === 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEmpty) return;
    props.onAdd(title.trim());
    setTitle("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Название карточки"
      />
      <button
        className={styles.button}
        type="submit"
        disabled={isEmpty}
      >
        Добавить
      </button>
    </form>
  );
}
```

**Почему это работает:**
- `title.trim().length === 0` покрывает оба сценария: пустая строка и только пробелы.
- `disabled={isEmpty}` даёт видимую недоступность — в CSS уже есть `.button:disabled` с `opacity: 0.5; cursor: not-allowed`.
- `e.preventDefault()` + `<form onSubmit>` вместо `<button type="button" onClick>` — стандартный паттерн, предотвращает перезагрузку страницы.
- `setTitle("")` после добавления — сброс поля, как требует сценарий «поле остаётся доступным для ввода».

### Связь с App

`App.tsx` передаёт коллбек, который добавляет карточку в массив:

```tsx
const [cards, setCards] = useState<Card[]>([...]);

const handleAddCard = (title: string) => {
  setCards(prev => [...prev, { id: crypto.randomUUID(), title, isDone: false }]);
};

<NewCardForm onAdd={handleAddCard} />
```

## Рассмотренные альтернативы

### Отклонённый вариант: сообщение об ошибке под полем ввода

**Идея:** При попытке добавить пустое название показывать текст `"Введите название карточки"` под `<input>`.

**Почему отклонено:** Proposal требует только `disabled`-состояние кнопки как механизм обратной связи. Сценарий «Пустое поле при открытии доски» описывает только визуальную недоступность кнопки — никаких сообщений об ошибке. Добавление текстовой обратной связи расширяет scope.

### Отклонённый вариант: валидация в App.tsx

**Идея:** Передавать строку из NewCardForm в App, а валидацию (`trim().length === 0`) делать в родителе.

**Почему отклонено:** Валидация — ответственность формы, которая знает о собственных полях. Вынос в App создаст лишний callback `onInputChange` и продублирует логику пустого поля. NewCardForm — единственный владелец ввода, он и должен проверять.

### Отклонённый вариант: `<button type="button" onClick={...}>`

**Идея:** Оставить `type="button"` и повесить `onClick` прямо на кнопку.

**Почему отклонено:** `onClick` на кнопке не получает `event.preventDefault()` — при нажатии Enter в `<input>` страница перезагрузится. `<form onSubmit>` — стандартный паттерн, который обрабатывает и клик, и Enter, и не требует ручной обработки клавиатуры.

## Зависимости

- CSS-стиль `.button:disabled` уже есть в `NewCardForm.module.css` — дополнительная стилизация не нужна.
- `useState` и `FormEvent` — стандартный React, без новых зависимостей.

## Файлы для изменения

| Файл | Изменение |
|------|-----------|
| `client/src/components/NewCardForm/NewCardForm.tsx` | Controlled input, state, onSubmit, disabled, prop onAdd |
| `client/src/App.tsx` | useState для cards, коллбек onAdd, передача в NewCardForm |
