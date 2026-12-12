import type { Card } from "../types/card.ts";

let cards: Card[] = [
    {
        id: '1',
        title: 'Card 1',
        isDone: false,
        isUrgent: false
    },
    {
        id: '2',
        title: 'Card 2',
        isDone: false,
        isUrgent: false
    },
    {
        id: '3',
        title: 'Card 3',
        isDone: false,
        isUrgent: false
    },
];

export async function getAllCards(): Promise<Card[]> {
    return cards;
}

export async function createCard(title: string): Promise<Card> {
    const newCard: Card = {
        id: Date.now().toString(), // Генерируем уникальный ID, а не хардкодим "2"
        title: title,
        isDone: false,
        isUrgent: false
    };

    cards.push(newCard);

    return newCard;
}

export async function deleteCard(id: string): Promise<boolean> {
    const oldLength = cards.length;
    

    const newCards = cards.filter(
        card => String(card.id) !== String(id)
    );

    cards = newCards;

    return oldLength !== cards.length;
}