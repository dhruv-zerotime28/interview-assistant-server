import { Router} from "express";
import { getQuestionsByRoleAndLevelController,submitQuestionsController } from "../controllers";

const questionRouter = Router();

questionRouter.get("/bank", getQuestionsByRoleAndLevelController);
questionRouter.post("/submit",submitQuestionsController);



// Generate questions using OpenAI
// questionRouter.post("/generate", async (req: Request, res: Response) => {
//   try {
//     const { role, level, count = 5 } = req.body;
//     const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

//     const message = await client.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "user",
//           content: `Generate ${count} technical interview questions for a ${level}-level ${role} engineer. Format as JSON array with fields: text (string), category (string).`,
//         },
//       ],
//     });

//     const responseText = message.choices[0].message.content || "";
//     const jsonMatch = responseText.match(/\[[\s\S]*\]/);
//     if (!jsonMatch) {
//       throw new Error("No JSON array found in response");
//     }

//     const generatedQuestions = JSON.parse(jsonMatch[0]);
//     const savedQuestions = [];

//     for (const q of generatedQuestions) {
//       const question = await prisma.question.create({
//         data: {
//           role,
//           level,
//           text: q.text,
//           category: q.category,
//           expectedKeyPoints: q.expectedKeyPoints,
//         },
//       });
//       savedQuestions.push(question);
//     }

//     res.json(savedQuestions);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Failed to generate questions" });
//   }
// });

export default questionRouter;
