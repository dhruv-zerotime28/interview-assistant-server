import { Request, Response } from "express";
import { fetchAnswerEvaluationService,getSessionEvaluationService } from "../services";

export const fetchAnswerEvaluation = async (req: Request, res: Response) => {
  try {
    const { sessionId, questionId } = req.query;
    if (!sessionId || !questionId) {
      return res.status(400).json({ error: "Missing sessionId or questionId" });
    }

    const evaluation = await fetchAnswerEvaluationService(
      Number(sessionId),
      Number(questionId),
    );

    if (!evaluation) {
      return res
        .status(404)
        .json({ error: "Evaluation not found for given session and question" });
    }

    return  res.json({message: "Questions fetched successfully", data : evaluation});;
  } catch (error) {
    console.error("Error fetching answer evaluation:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getSessionEvaluationController = async (req: Request, res: Response) => {
  try {
    const { sessionId} = req.query;
    if (!sessionId ) {
      return res.status(400).json({ error: "Missing sessionId" });
    }

    const evaluation = await getSessionEvaluationService(
      Number(sessionId)
    );

    if (!evaluation) {
      return res
        .status(404)
        .json({ error: "Evaluation not found for given session and question" });
    }

    return  res.json({message: "Questions fetched successfully", data : evaluation});;
  } catch (error) {
    console.error("Error fetching answer evaluation:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};