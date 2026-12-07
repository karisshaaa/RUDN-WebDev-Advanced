import { useState } from "react";
import styles from "./NewCardForm.module.css";

type NewCardFormProps = {
  onAdd: (title: string) => void;
};

export function NewCardForm({ onAdd }: NewCardFormProps) {
  const [title, setTitle] = useState("");
  const isEmpty = title.trim().length === 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEmpty) return;
    onAdd(title.trim());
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
