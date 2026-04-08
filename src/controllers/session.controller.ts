import {createNewSessionService} from "../services";
import { Request,Response } from "express";


export const createNewSessionController = async (req: Request, res: Response) => {
  try {
    const session = await createNewSessionService(req.body);
    res.json({message : "New session Created!", data:session });
  } catch (error) {
    console.error("Error in createNewSessionController:", error);
    res.status(500).json({ error: "Failed to start session" });
  }
};