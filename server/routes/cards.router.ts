import { Router } from "express";
import { getAll, create, remove, markDone } from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";
import { validateIsDone } from "../middleware/validateIsDone.ts";

export const cardsRouter = Router();

cardsRouter.get("/", getAll);
cardsRouter.post("/", validateNewCard, create);
cardsRouter.delete("/:id", remove);
cardsRouter.patch("/:id/done", validateIsDone, markDone);