import * as cardsRepository from "../repositories/cards.repository.ts";
import type { Card } from "../types/card.ts";

const CURRENT_USER_ID = 1;

export async function getAllCards(hideDone?: boolean): Promise<Card[]> {
  return cardsRepository.findAll(hideDone);
}

export async function createCard(title: string): Promise<Card> {
  return cardsRepository.insert(title, CURRENT_USER_ID);
}

export async function deleteCard(id: number): Promise<boolean> {
  return cardsRepository.deleteById(id);
}

export async function setDone(
  id: number,
  isDone: boolean,
): Promise<Card | null> {
  return cardsRepository.setDone(id, isDone);
}
