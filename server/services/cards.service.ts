import type { Card } from "../types/card.ts";

let cards: Card[] = [
    {
        id: '1',
        title: 'Первая карточка',
        isDone: false,
        isUrgent: false
    },
    {
        id: '2',
        title: 'Вторая карточка',
        isDone: false,
        isUrgent: false
    },
    {
        id: '3',
        title: 'Третья карточка',
        isDone: false,
        isUrgent: false
    },
];

export async function getAllCards(): Promise<Card[]> {
    return cards;
}

export async function createCard(title: string): Promise<Card> {
    const newCard: Card = {
        id: Date.now().toString(),
        title: title,
        isDone: false,
        isUrgent: false
    };

    cards.push(newCard);

    return newCard;
}

export async function deleteCard(id: string): Promise<boolean> {
    console.log('--- ПОПЫТКА УДАЛЕНИЯ ---');
    console.log('Пришел ID:', id, 'Тип:', typeof id);
    console.log('Все карточки до удаления:', cards);

    const cardIndex = cards.findIndex(card => String(card.id) === String(id));

    console.log('Найден индекс:', cardIndex);

    if (cardIndex === -1) {
        return false;
    }

    cards.splice(cardIndex, 1);
    console.log('Карточки после удаления:', cards);
    return true;
}