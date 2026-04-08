import { z } from "zod";

export const AnswerEvaluationSchema = z.object({
  score: z.number().min(0).max(10),
  verdict: z.enum(["POOR", "AVERAGE", "GOOD", "EXCELLENT"]),
  summary: z.string().min(1),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  evaluation: z.object({
    understanding: z.number().min(0).max(10),
    correctness: z.number().min(0).max(10),
    depth: z.number().min(0).max(10),
    clarity: z.number().min(0).max(10),
    structure: z.number().min(0).max(10),
    practicalThinking: z.number().min(0).max(10),
  }),
  rawResponse: z.record(z.any()).optional(),
});

export const normalizeVerdict = (verdict: string) => {
  return verdict.toUpperCase() as "POOR" | "AVERAGE" | "GOOD" | "EXCELLENT";
};

export interface AnswerEvaluationResponse {
  score: number
  verdict: "POOR" | "AVERAGE" | "GOOD" | "EXCELLENT"
  summary: string
  strengths: string[]
  weaknesses: string[]
  evaluation: {
    understanding: number
    correctness: number
    depth: number
    clarity: number
    structure: number
    practicalThinking: number
  }
  rawResponse?: Record<string, any> // optional full AI response
}


export const VerdictEnum = z.enum([
  "EXCELLENT",
  "GOOD",
  "AVERAGE",
  "POOR",
]);

// 🔹 Prompt for session evaluation (used in open-api-calls.ts)
export const SessionEvaluationSchema = z.object({
  overallScore: z.number().min(0).max(10),

  verdict: VerdictEnum,

  summary: z.string().min(1),

  strengths: z.array(z.string()).min(1),
  weaknesses: z.array(z.string()).min(1),

  recommendation: z.string().min(1),
});


export type SessionEvaluationAIResponse = z.infer<
  typeof SessionEvaluationSchema
>;