import * as cardsRepository from "../repositories/cards.repository.ts";
import type { Card } from "../types/card.ts";
import type { Role } from "../types/user.ts";

export type RemoveResult = "ok" | "not-found" | "forbidden";

export async function getAllCards(hideDone?: boolean): Promise<Card[]> {
  return cardsRepository.findAll(hideDone);
}

export async function createCard(title: string, userId: number): Promise<Card> {
  return cardsRepository.insert(title, userId);
}

export async function deleteCard(
  cardId: number,
  userId: number,
  role: Role,
): Promise<RemoveResult> {
  const card = await cardsRepository.findById(cardId);

  if (card === null) {
    return "not-found";
  }

  const isOwner = card.ownerId === userId;
  const isModerator = role === "moderator";

  if (!isOwner && !isModerator) {
    return "forbidden";
  }

  await cardsRepository.deleteById(cardId);
  return "ok";
}

export async function setDone(
  id: number,
  isDone: boolean,
): Promise<Card | null> {
  return cardsRepository.setDone(id, isDone);
}
