import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { validateCardDone, validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", cardsController.getCards);
cardsRouter.post("/", validateNewCard, cardsController.createCard);
cardsRouter.patch("/:id/done", validateCardDone, cardsController.markCardDone);
cardsRouter.delete("/:id", cardsController.deleteCard);
