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

export function getAllCards() {
    return cards;
}

export function createCard(title: string) {
    const newCard: Card = {
        id: "2",
        title: title,
        isDone: false,
        isUrgent: false
    };

    cards.push(newCard);

    return newCard;
}

export function deleteCard(id: string) {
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