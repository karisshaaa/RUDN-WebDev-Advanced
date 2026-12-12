import { useState } from "react";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import { deleteCard } from "./api/cards";
import styles from "./App.module.css";
import type { Card } from "./types/card";

const initialCards: Card[] = [
  {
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
    isDone: true
  },
  {
    id: '4',
    title: "Четвертая карточка",
    isDone: false
  }
];

export function App() {
  const [cards, setCards] = useState<Card[]>(initialCards);

  const handleAddCard = (title: string) => {
    setCards(prev => [...prev, { id: crypto.randomUUID(), title, isDone: false }]);
  };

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

  return (
    <div className={styles.app}>
      <BoardHeader />
      <NewCardForm onAdd={handleAddCard} />
      <BoardColumn cards={cards} onDelete={handleDeleteCard} />
    </div>
  );
}


