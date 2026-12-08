import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { validateCardDone, validateNewCard } from "../middleware/validateNewCard.ts";
import { requireAuth } from "../middleware/requireAuth.ts";

export const cardsRouter = Router();

cardsRouter.get("/", cardsController.getCards);
cardsRouter.post("/", requireAuth, validateNewCard, cardsController.createCard);
cardsRouter.patch("/:id/done", requireAuth, validateCardDone, cardsController.markCardDone);
cardsRouter.delete("/:id", requireAuth, cardsController.deleteCard);
