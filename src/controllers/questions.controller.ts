import { getQuestionsById, getQuestionsByRoleAndLevel } from "../services";
import { ExperienceLevel } from "@prisma/client";
import { Request, Response } from "express";

export const getQuestionsByRoleAndLevelController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { role, level } = req.query;

    // // 1️⃣ Check if query params exist and are strings
    // if (typeof role !== "number" || typeof level !== "string") {
    //   return res
    //     .status(400)
    //     .json({
    //       error:
    //         "Role and level query parameters are required and must be strings",
    //     });
    // }

    // 2️⃣ Check if level is a valid enum value
    if (!Object.values(ExperienceLevel).includes(level as ExperienceLevel)) {
      return res.status(400).json({
        error: `Level must be one of: ${Object.values(ExperienceLevel).join(", ")}`,
      });
    }

    // 3️⃣ Now role is string, level is valid
    const levelEnum = level as ExperienceLevel;
    const question = await getQuestionsByRoleAndLevel(Number(role), levelEnum);
    res.json({ message: "Questions fetched successfully", data: question });
  } catch (error) {
    console.error("Error fetching questions by role and level:", error);
    throw error;
  }
};

export const submitQuestionsController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { questionId, sessionId , file } = req.body;

    console.log("Received answer submission:", { questionId, sessionId, file });
    if (typeof questionId !== "number" || typeof sessionId !== "string") {
      return res.status(400).json({
        error: "Question ID must be a number and session ID must be a string",
      });
    }
    // const question = await submitQuestionService(questionId, userAnswer);
    // if (!question) {
    //   return res.status(404).json({ error: "Question not found" });
    // }
    return res.json({ message: "Answer submitted successfully" });
  } catch (error) {
    console.error("Error submitting question answer:", error);
    throw error;
  }
};
