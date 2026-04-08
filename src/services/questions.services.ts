import { prisma } from "../db/dbStart.js";
import { ExperienceLevel } from "@prisma/client";

export const getQuestionsById = async (questionId: number) => {
  try {
    const question = await prisma.question.findUnique({
      where: { id: questionId },
    });
    if (!question) {
      throw new Error(`Question with ID ${questionId} not found`);
    }
    return question;
  } catch (error) {
    console.error("Error fetching question by ID:", error);
    throw error;
  }
};

export const getQuestionsByRoleAndLevel = async (roleId: number, level: ExperienceLevel) => {
  try {
    const questions = await prisma.question.findMany({
      where: {
        roleId,  // use the foreign key
        level,
      },
    });
    return questions;
  } catch (error) {
    console.error("Error fetching questions by role and level:", error);
    throw error;
  }
};