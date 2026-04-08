import { Router, Request, Response } from "express";
import OpenAI from "openai";
import fs from "fs";

const transcriptionRouter = Router();
const openai = new OpenAI();

transcriptionRouter.get("/", async (req: Request, res: Response) => {
  const transcription = await openai.audio.transcriptions.create({
  file: fs.createReadStream("/Users/zerotimesolutions/Documents/d-Projects/zts-interview-assistant/server/public/testing.m4a"),
  model: "gpt-4o-transcribe",
});
console.log(transcription.text);
});


transcriptionRouter.post("/questions", async (req: Request, res: Response) => {
//   const transcription = await openai.audio.transcriptions.create({
//   file: fs.createReadStream("/Users/zerotimesolutions/Documents/d-Projects/zts-interview-assistant/server/public/testing.m4a"),
//   model: "gpt-4o-transcribe",
// });
});

export default transcriptionRouter;