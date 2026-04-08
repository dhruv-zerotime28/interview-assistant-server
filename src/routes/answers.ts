import { Router} from "express";
import {fetchAnswerEvaluation, getSessionEvaluationController} from "../controllers";
const answerRouter = Router();

answerRouter.get("/evaluation",fetchAnswerEvaluation);
answerRouter.get("/session-evaluation",getSessionEvaluationController);

// Submit an answer for evaluation
// answerRouter.post(
//   "/:sessionId/question/:questionId",
//   async (req: Request, res: Response) => {
//     try {
//       const { sessionId, questionId } = req.params;
//       const { transcript } = req.body;

//       // Save answer
//       const answer = await prisma.answer.create({
//         data: {
//           sessionId: parseInt(sessionId),
//           questionId: parseInt(questionId),
//           transcript,
//         },
//       });

//       // Evaluate using OpenAI GPT
//       const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

//       const response = await client.chat.completions.create({
//         model: "gpt-4o-mini",
//         messages: [
//           {
//             role: "user",
//             content: `Evaluate this interview answer on a scale of 1-10 for: language, explanation, coding, concepts. Return JSON: {language: number, explanation: number, coding: number, concepts: number, overall: number, feedback: string}

// Answer: "${transcript}"`,
//           },
//         ],
//       });

//       const evaluationText = response.choices[0].message.content || "";

//       // Parse evaluation
//       const jsonMatch = evaluationText.match(/\{[\s\S]*\}/);
//       const evaluationData = jsonMatch ? JSON.parse(jsonMatch[0]) : null;

//       if (evaluationData) {
//         const evaluation = await prisma.evaluation.create({
//           data: {
//             language: evaluationData.language,
//             explanation: evaluationData.explanation,
//             coding: evaluationData.coding,
//             concepts: evaluationData.concepts,
//             overall: evaluationData.overall,
//             feedback: evaluationData.feedback,
//           },
//         });

//         await prisma.answer.update({
//           where: { id: answer.id },
//           data: { evaluationId: evaluation.id },
//         });
//       }

//       res.json({
//         answerId: answer.id,
//         evaluation: evaluationData,
//       });
//     } catch (error) {
//       console.error(error);
//       res.status(500).json({ error: "Failed to evaluate answer" });
//     }
//   },
// );

export default answerRouter;
