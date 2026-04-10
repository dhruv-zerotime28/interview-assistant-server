import {
  createNewSessionService,
  getAllSessionsService,
  getSessionByIdService,
  getQuestionIdsService
} from "../services";
import { Request, Response } from "express";

export const createNewSessionController = async (
  req: Request,
  res: Response,
) => {
  try {
    const session = await createNewSessionService(req.body);
    res.json({ message: "New session Created!", data: session });
  } catch (error) {
    console.error("Error in createNewSessionController:", error);
    res.status(500).json({ error: "Failed to start session" });
  }
};

export const getSessionByIdController = async (req: Request, res: Response) => {
  try {
    const sessionId = parseInt(req.params.id, 10);
    console.log("Fetching session with ID:", sessionId);
    const session = await getSessionByIdService(sessionId);
    if (!session) {
      return res.status(404).json({ error: "Session not found" });
    }
    res.json({ data: session });
  } catch (error) {
    console.error("Error in getSessionByIdController:", error);
    res.status(500).json({ error: "Failed to retrieve session" });
  }
};

export const getAllSessionsController = async (req: Request, res: Response) => {
  try {
    const sessions = await getAllSessionsService(req.query);
    res.json({ message: "Sessions retrieved successfully", data: sessions });
  } catch (error) {
    console.error("Error in getAllSessionsController:", error);
    res.status(500).json({ error: "Failed to retrieve sessions" });
  }
};

export const getQuestionIdsController = async (req: Request, res: Response) => {
  try {
    const {sessionId} = req.query;
    console.log("Received request for question IDs with sessionId:", sessionId);
    const questionIds = await getQuestionIdsService(Number(sessionId));
    res.json({ message: "Question IDs retrieved successfully", data: questionIds });
  } catch (error) {
    console.error("Error in getQuestionIdsController:", error);
    res.status(500).json({ error: "Failed to retrieve question IDs" });
  }
};