import type { Card } from "../types/card.ts";

const cards: Card[] = [
  {
    id: "1",
    title: "Первая карточка",
    isDone: false,
    isUrgent: false,
  },
  {
    id: "2",
    title: "Вторая карточка",
    isDone: false,
    isUrgent: false,
  },
  {
    id: "3",
    title: "Третья карточка",
    isDone: false,
    isUrgent: false,
  },
];

export async function getAllCards(): Promise<Card[]> {
  return cards;
}

export async function createCard(title: string): Promise<Card> {
  const newCard: Card = {
    id: Date.now().toString(),
    title,
    isDone: false,
    isUrgent: false,
  };

  cards.push(newCard);
  return newCard;
}

export async function deleteCard(id: string): Promise<boolean> {
  const cardIndex = cards.findIndex((card) => String(card.id) === String(id));

  if (cardIndex === -1) {
    return false;
  }

  cards.splice(cardIndex, 1);
  return true;
}
export async function setDone(
  id: string,
  isDone: boolean,
): Promise<Card | null> {
  const card = cards.find((c) => String(c.id) === String(id));

  if (!card) {
    return null;
  }

  card.isDone = isDone;
  return card;
}