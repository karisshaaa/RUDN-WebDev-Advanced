import { useState, useEffect } from "react";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import { deleteCard, fetchCards } from "./api/cards"; // Добавили fetchCards
import styles from "./App.module.css";
import type { Card } from "./types/card";

export function App() {
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    fetchCards()
      .then(data => setCards(data))
      .catch(err => console.error("Ошибка загрузки:", err));
  }, []);

  const handleAddCard = async (title: string) => {
    setCards(prev => [...prev, { id: crypto.randomUUID(), title, isDone: false }]);
  };

  const handleDeleteCard = async (id: string) => {
    const confirmed = window.confirm("Вы уверены, что хотите удалить эту карточку?");
    if (!confirmed) return;

    try {
      await deleteCard(id);
      setCards(prev => prev.filter(card => card.id !== id));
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