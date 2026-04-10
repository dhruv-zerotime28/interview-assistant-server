import OpenAI from "openai";
import fs from "fs";
import { questionReviewPrompt, sessionEvaluationPrompt } from "./prompts.js";
import {
  normalizeVerdict,
  AnswerEvaluationResponse,
  AnswerEvaluationSchema,
  SessionEvaluationSchema,
} from "../types/llm.types.js";

const openai = new OpenAI();

export const transcribeAudioFile = async (
  filePath: string,
  questionId: number,
) => {
  try {
    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(filePath),
      model: "gpt-4o-transcribe",
    });
    console.log("Transcription result for question", questionId, ":", transcription.text);
    return transcription.text;
  } catch (error) {
    console.error("Error processing audio:", error);
    return "error";
    // throw error;
  }
};


function cleanJsonString(content: string): string {
  return content
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
}

export const getQuestionsReview = async (
  question: string,
  answer: string,
): Promise<AnswerEvaluationResponse | null> => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: questionReviewPrompt,
        },
        {
          role: "user",
          content: `
          Question:
          ${question}

          Candidate Answer:
          ${answer}
          `,
        },
      ],
      temperature: 0.3,
    });

    const content = response.choices[0].message.content;

    if (!content) {
      throw new Error("Empty response from AI");
    }

    const cleaned = cleanJsonString(content);

    // 🔥 Step 1: Parse JSON safely
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      console.error("❌ Invalid JSON from AI:", content);
      return null;
    }

    // 🔥 Step 2: Normalize fields
    parsed.verdict = normalizeVerdict(parsed.verdict);

    // 🔥 Step 3: Validate with Zod
    const validation = AnswerEvaluationSchema.safeParse(parsed);

    if (!validation.success) {
      console.error(
        "❌ AI response validation failed:",
        validation.error.format(),
      );
      return null;
    }

    // ✅ Valid data
    const validData = validation.data;
    console.log("✅ Valid AI review for question:", validData);
    return validData;
  } catch (error) {
    console.error("Error getting review:", error);
    return null;
  }
};


// 🔹 Individual compressed answer sent to AI
export interface CompressedAnswer {
  question: string;
  answerSummary: string;

  score?: number;

  understanding?: number;
  correctness?: number;
  depth?: number;
  clarity?: number;
  structure?: number;
  practicalThinking?: number;
}

// 🔹 Precomputed averages (you control this, not AI)
export interface SessionAverages {
  avgUnderstanding: number;
  avgCorrectness: number;
  avgDepth: number;
  avgClarity: number;
  avgStructure: number;
  avgPracticalThinking: number;
}

// 🔹 Expected AI response (STRICT)
export type Verdict = "EXCELLENT" | "GOOD" | "AVERAGE" | "POOR";

export interface SessionEvaluationAIResponse {
  overallScore: number;
  verdict: Verdict;

  summary: string;

  strengths: string[];
  weaknesses: string[];

  recommendation: string;
}

export const getSessionEvaluation = async (
  averages: SessionAverages,
  compressedAnswers: CompressedAnswer[]
): Promise<SessionEvaluationAIResponse> => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5-mini",
      temperature: 1,
      messages: [
        {
          role: "system",
          content: sessionEvaluationPrompt,
        },
        {
          role: "user",
          content: JSON.stringify({
            meta: averages,
            answers: compressedAnswers,
          }),
        },
      ],
    });

    const raw = response.choices[0]?.message?.content || "{}";

    let parsed: unknown;

    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      console.error("❌ Invalid JSON:", raw);
      throw new Error("Invalid JSON from AI");
    }

    // ✅ Zod validation (THE IMPORTANT PART)
    const result = SessionEvaluationSchema.safeParse(parsed);

    if (!result.success) {
      console.error("❌ Zod validation error:", result.error.format());
      console.error("❌ AI RAW:", parsed);
      throw new Error("AI response schema invalid");
    }

    return result.data;
  } catch (error) {
    console.error("Session evaluation AI error:", error);
    throw error;
  }
};



