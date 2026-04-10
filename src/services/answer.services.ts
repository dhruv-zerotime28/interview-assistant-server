import { prisma } from "../db/dbStart.js";
import { getSessionEvaluation } from "../llm_service/open-api-calls.js";
import { AnswerEvaluationResponse } from "../types/llm.types.js";

interface CreateAnswerData {
  sessionId: number;
  questionId: number;
  transcript: string;
  aiEvaluation: AnswerEvaluationResponse;
}

export const createAnswer = async (answerData: CreateAnswerData) => {
  const { sessionId, questionId, transcript, aiEvaluation } = answerData;

  try {
    const newAnswer = await prisma.answer.create({
      data: {
        sessionId,
        questionId,
        transcript,
        aiEvaluation: {
          create: {
            score: aiEvaluation.score,
            verdict: aiEvaluation.verdict,
            summary: aiEvaluation.summary,
            strengths: aiEvaluation.strengths,
            weaknesses: aiEvaluation.weaknesses,
            understanding: aiEvaluation.evaluation.understanding,
            correctness: aiEvaluation.evaluation.correctness,
            depth: aiEvaluation.evaluation.depth,
            clarity: aiEvaluation.evaluation.clarity,
            structure: aiEvaluation.evaluation.structure,
            practicalThinking: aiEvaluation.evaluation.practicalThinking,
            rawResponse: aiEvaluation.rawResponse ?? undefined,
          },
        },
      },
      include: {
        aiEvaluation: true, // return the nested evaluation as well
      },
    });

    console.log("Answer created with ID:", newAnswer.id);
    return newAnswer;
  } catch (error) {
    console.error("Error creating answer:", error);
    throw error; // propagate to caller
  }
};

export const fetchAnswerEvaluationService = async (
  sessionId: number,
  questionId: number,
) => {
  try {
    const answer = await prisma.answer.findFirst({
      where: {
        sessionId,
        questionId,
      },
      include: {
        aiEvaluation: true,
      },
    });

    if (!answer?.aiEvaluation) {
      return null;
    }

    return answer.aiEvaluation;
  } catch (error) {
    console.error("Error fetching answer evaluation:", error);
    throw error;
  }
};

const trim = (text: string = "", max = 180) =>
  text.length > max ? text.slice(0, max) + "..." : text;

export const getSessionEvaluationService = async (sessionId: number) => {
  try {
    const answers = await prisma.answer.findMany({
      where: { sessionId },
      include: {
        question: true,
        aiEvaluation: true,
      },
    });

    if (!answers.length) throw new Error("No answers found");

    const validAnswers = answers.filter((a) => a.aiEvaluation);

    if (!validAnswers.length) throw new Error("No evaluations found");

    // Sort
    const sorted = validAnswers.sort(
      (a, b) => (b.aiEvaluation!.score ?? 0) - (a.aiEvaluation!.score ?? 0)
    );

    // Select top + bottom
    const top = sorted.slice(0, 5);
    const bottom = sorted.slice(-5);

    const selectedMap = new Map<number, typeof validAnswers[0]>();
    [...top, ...bottom].forEach((a) => selectedMap.set(a.id, a));
    const selectedAnswers = Array.from(selectedMap.values());

    // Compress
    const compressedAnswers = selectedAnswers.map((a) => ({
      question: a.question.text,
      answerSummary: trim(a.aiEvaluation?.summary || ""),

      score: a.aiEvaluation?.score,

      understanding: a.aiEvaluation?.understanding,
      correctness: a.aiEvaluation?.correctness,
      depth: a.aiEvaluation?.depth,
      clarity: a.aiEvaluation?.clarity,
      structure: a.aiEvaluation?.structure,
      practicalThinking: a.aiEvaluation?.practicalThinking,
    }));

    // Averages
    type EvalKeys =
      | "understanding"
      | "correctness"
      | "depth"
      | "clarity"
      | "structure"
      | "practicalThinking";

    const avg = (key: EvalKeys) =>
      validAnswers.reduce(
        (acc, a) => acc + (a.aiEvaluation?.[key] ?? 0),
        0
      ) / validAnswers.length;

    const averages = {
      avgUnderstanding: avg("understanding"),
      avgCorrectness: avg("correctness"),
      avgDepth: avg("depth"),
      avgClarity: avg("clarity"),
      avgStructure: avg("structure"),
      avgPracticalThinking: avg("practicalThinking"),
    };

    // ✅ Correct AI call
    const parsed = await getSessionEvaluation(
      averages,
      compressedAnswers
    );

    const finalData = {
      overallScore: parsed.overallScore,
      verdict: parsed.verdict,

      summary: parsed.summary,
      strengths: parsed.strengths,
      weaknesses: parsed.weaknesses,

      ...averages,

      recommendation: parsed.recommendation,
      rawResponse: parsed,
    };

    const addSessionEvaluation = await prisma.sessionEvaluation.create({
      data: {
        sessionId,
        overallScore: finalData.overallScore,
        verdict: finalData.verdict,
        summary: finalData.summary,
        strengths: finalData.strengths,
        weaknesses: finalData.weaknesses,
        avgUnderstanding: finalData.avgUnderstanding,
        avgCorrectness: finalData.avgCorrectness,
        avgDepth: finalData.avgDepth,
        avgClarity: finalData.avgClarity,
        avgStructure: finalData.avgStructure,
        avgPracticalThinking: finalData.avgPracticalThinking,
        recommendation: finalData.recommendation,
        rawResponse: JSON.stringify(finalData.rawResponse),
      },
    });

    console.log("Session evaluation saved with ID:", addSessionEvaluation.id);  
    return finalData;
  } catch (error) {
    console.error("Error fetching session evaluation:", error);
    throw error;
  }
};
