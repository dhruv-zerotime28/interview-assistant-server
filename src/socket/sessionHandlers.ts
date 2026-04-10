import { Session } from "../types/session.types";
import path from "path";
import fs from "fs";
import { getQuestionsById } from "../services";
import { transcribeAudioFile, getQuestionsReview } from "../llm_service/open-api-calls";
import { deleteFile } from "../utils";
import { createAnswer } from "../services";

export function createSession(): Session {
  return {
    sessionId: null,
    questionId: null,
    seq: 0,
    writeStream: undefined,
    lastMeta: null,
    filePath: null,
  };
}

export function handleStart(ws: any, data: any, session: Session) {
  session.questionId = data.questionId;
  session.sessionId = data.sessionId;
  session.seq = 0;

  const fileName = `recording-${data.questionId}-${Date.now()}.webm`;
  const filePath = path.join(process.cwd(), "recordings", fileName);

  fs.mkdirSync("recordings", { recursive: true });

  session.writeStream = fs.createWriteStream(filePath);
  session.filePath = filePath;
  console.log("START:", fileName);
}

export function handleChunkMeta(ws: any, data: any, session: Session) {
  session.lastMeta = data;
  console.log("CHUNK_META:", data.seq, "Question:", session.questionId);
  // Optional: validate sequence
  if (data.seq !== session.seq) {
    console.warn("Out of order chunk", data.seq, session.seq);
  }

  session.seq++;
}

export function handleBinary(ws: any, message: Buffer, session: Session) {
  console.log("Received binary chunk, size:", message.byteLength);
  if (!session.writeStream) return;

  session.writeStream.write(message);
}

export function handleEnd(ws: any, data: any, session: Session) {
  console.log("END:", session.questionId,session.sessionId);
  if (!session.writeStream || !session.filePath) return;

  const filePath = session.filePath;
  const questionId = session.questionId;
  const sessionId = session.sessionId;
  // ✅ WAIT for file to finish writing
  session.writeStream.end(async () => {
    console.log("✅ File fully written");

    try {
      const text = await transcribeAudioFile(filePath, questionId!);
      const {text: questionText} = await getQuestionsById(questionId!);
      const review = await getQuestionsReview(questionText, text);

      if(!review) {
        console.error("Failed to get valid review from AI");
        return;
      }

      const addAnswerToDb = await createAnswer({
        sessionId: sessionId || 8,
        questionId: questionId!,
        transcript: text,
        aiEvaluation: review,
      });

      console.log("Answer saved to DB:", addAnswerToDb);
      ws.send(
        JSON.stringify({
          type: "QUESTION_REVIEW",
          questionId,
          review,
        }),
      );
    } catch (err) {
      console.error("Transcription failed:", err);
    }
  });

  // deleteFile(filePath);
  // reset immediately (safe)
  session.questionId = null;
  session.seq = 0;
  session.writeStream = undefined;
}




