import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";

export async function getAll(req: Request, res: Response) {
  const cards = await cardsService.getAllCards();
  res.json(cards);
}

export async function create(req: Request, res: Response) {
  // В req.body лежит объект { title: "..." }, а не просто строка!
  const { title } = req.body; 
  const card = await cardsService.createCard(title.trim());
  res.status(201).json(card);
}

export async function remove(req: Request, res: Response) {
  // Берем ID из пути или из query, чтобы поддерживать оба варианта
  const id = req.params.id || req.query.id?.toString();
  console.log('Ищем ID для удаления:', id);

  if (!id) {
    res.status(400).json({ error: "ID не передан" });
    return;
  }

  const isDeleted = await cardsService.deleteCard(id);

  if (!isDeleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(204).end();
}