import { ExperienceLevel } from "@prisma/client";
export interface Session {
  sessionId: number | null
  questionId: number | null
  seq: number
  writeStream?: NodeJS.WritableStream
  lastMeta?: any
  filePath: string | null
}

export interface AnswerData {
  questionId: number
  answerText: string
  
}

export interface CreateSessionInput {
  candidateName: string;
  roleId: number;
  level: ExperienceLevel;
  meetingLink?: string; // optional if sometimes you don't have a meeting link yet
}