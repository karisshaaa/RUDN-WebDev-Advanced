import { useState, useEffect } from "react";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import { createCard, deleteCard, fetchCards, markCardDone } from "./api/cards";
import { useBoardFiltersStore } from "./store/useBoardFiltersStore";
import styles from "./App.module.css";
import type { Card } from "./types/card";

export function App() {
  const [cards, setCards] = useState<Card[]>([]);
  const hideDone = useBoardFiltersStore((state) => state.hideDone);

  useEffect(() => {
    console.log("hideDone изменился:", hideDone);
    fetchCards(hideDone)
      .then(data => setCards(data))
      .catch(err => console.error("Ошибка загрузки:", err));
  }, [hideDone]);

  const handleAddCard = async (title: string) => {
    try {
      const newCard = await createCard(title);
      setCards(prev => [...prev, newCard]);
    } catch {
      alert("Не удалось создать карточку");
    }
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

  const handleToggleDone = async (id: string, isDone: boolean) => {
    try {
      const updated = await markCardDone(id, isDone);
      setCards(prev => prev.map(card => (card.id === id ? updated : card)));
    } catch {
      alert("Не удалось изменить статус карточки");
    }
  };

  return (
    <div className={styles.app}>
      <BoardHeader />
      <NewCardForm onAdd={handleAddCard} />
      <BoardColumn
        cards={cards}
        onDelete={handleDeleteCard}
        onToggleDone={handleToggleDone}
      />
    </div>
  );
}