import { Router } from "express";
import {  createNewSessionController,
  getAllSessionsController,
  getSessionByIdController,
getQuestionIdsController } from "../controllers";

const sessionRouter = Router();

sessionRouter.get('/', getAllSessionsController);
sessionRouter.post("/create",createNewSessionController);
sessionRouter.get("/getQuestionIds", getQuestionIdsController);
sessionRouter.get('/:id', getSessionByIdController);

export default sessionRouter;
