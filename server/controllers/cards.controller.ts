import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";
import { currentUser } from "../middleware/requireAuth.ts";

export async function getAll(req: Request, res: Response) {
  let hideDone: boolean | undefined;

  if (req.query.hideDone !== undefined) {
    if (req.query.hideDone === "true") {
      hideDone = true;
    } else if (req.query.hideDone === "false") {
      hideDone = false;
    } else {
      res.status(400).json({ error: "hideDone должен быть true или false" });
      return;
    }
  }

  const cards = await cardsService.getAllCards(hideDone);
  res.json(cards);
}

export async function create(req: Request, res: Response) {
  const user = currentUser(req);
  const { title } = req.body;
  const card = await cardsService.createCard(title.trim(), user.id);
  res.status(201).json(card);
}

export async function remove(req: Request, res: Response) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "id карточки должен быть целым положительным числом" });
    return;
  }

  const user = currentUser(req);
  const result = await cardsService.deleteCard(id, user.id, user.role);

  if (result === "not-found") {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  if (result === "forbidden") {
    res.status(403).json({ error: "Удалять можно только свои карточки" });
    return;
  }

  res.status(204).end();
}

export async function markDone(req: Request, res: Response) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: "id карточки должен быть целым положительным числом" });
    return;
  }

  const { isDone } = req.body;
  const card = await cardsService.setDone(id, isDone);

  if (!card) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.json(card);
}
