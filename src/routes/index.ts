import sessionRouter from "./sessions";
import questionRouter from "./questions";
import answerRouter from "./answers";
import transcriptionRouter from "./transcription";
import roleRouter from "./role.route";

import { Router } from "express";


export const apiRouter = Router();

apiRouter.use("/session", sessionRouter);
apiRouter.use("/questions", questionRouter);
apiRouter.use("/answer", answerRouter);
apiRouter.use("/transcriptions", transcriptionRouter);
apiRouter.use("/roles", roleRouter);
apiRouter.use("/roles", roleRouter);

export default apiRouter;