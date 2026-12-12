import { Router } from "express";
import { get, post, remove } from "../controllers/cards.controller.ts";
import { checkCard } from "../middlewares/checkCard.ts";

export const cardsRouter = Router();

cardsRouter.get('/api/cards', get);
cardsRouter.post('/api/cards', checkCard, post);
cardsRouter.delete('/api/cards', remove);