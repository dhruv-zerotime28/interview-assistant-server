import { Router, Request, Response } from "express";
import { createNewSessionController } from "../controllers/session.controller";

const sessionRouter = Router();

sessionRouter.post("/create",createNewSessionController);

export default sessionRouter;
