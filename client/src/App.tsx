import { useState, useEffect } from "react";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import { createCard, deleteCard, fetchCards } from "./api/cards";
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
    try {
      const newCard = await createCard(title); // POST /cards → сервер вернул карточку с id
      setCards(prev => [...prev, newCard]);
    } catch {
      alert("Не удалось создать карточку");
    }
  };

  const handleDeleteCard = async (id: string) => {
    const confirmed = window.confirm("Вы уверены, что хотите удалить эту карточку?");
    if (!confirmed) return;

    try {
      await deleteCard(id); // DELETE /cards/:id → 204
      setCards(prev => prev.filter(card => card.id !== id)); // убираем из стейта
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