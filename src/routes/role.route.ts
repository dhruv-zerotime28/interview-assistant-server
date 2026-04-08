import { getAllRolesController } from "../controllers";
import { Router } from "express";

const roleRouter = Router();

roleRouter.get("/", getAllRolesController);

export default roleRouter;