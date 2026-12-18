import { Router } from "express";
import { getAll, create, remove, markDone } from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";
import { validateIsDone } from "../middleware/validateIsDone.ts";
import { requireAuth } from "../middleware/requireAuth.ts";

export const cardsRouter = Router();

cardsRouter.get("/", getAll);
cardsRouter.post("/", requireAuth, validateNewCard, create);
cardsRouter.patch("/:id/done", requireAuth, validateIsDone, markDone);
cardsRouter.delete("/:id", requireAuth, remove);
