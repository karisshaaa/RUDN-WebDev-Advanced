import { Router } from "express";
import { getAll, create, remove } from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", getAll);
cardsRouter.post("/", validateNewCard, create);
cardsRouter.delete("/:id", remove); 