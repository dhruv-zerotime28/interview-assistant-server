import { prisma } from "../db/dbStart.js";
import { ExperienceLevel } from "@prisma/client";
import {transcribeAudioFile} from "../llm_service/open-api-calls";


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

export const submitQuestionService = async (questionId: number, userAnswer: Blob) => {
  try {
    const question = await prisma.question.findUnique({
      where: { id: questionId },
    });
    if (!question) {
      throw new Error(`Question with ID ${questionId} not found`);
    }

    // transcribe the file 
    // 
    return {
      question,
      userAnswer,
      feedback: "This is where feedback on the user's answer would go.",
    };
  } catch (error) {
    console.error("Error submitting question answer:", error);
    throw error;
  }
};