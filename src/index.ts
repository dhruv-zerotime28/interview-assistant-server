import "dotenv/config";
import express from "express";
import cors from "cors";
import { apiRouter } from "./routes/index.js";
import { createWSServer } from "./socket/ws.js";
import { disconnectDatabase, startServer } from "./db/dbStart.js";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api", apiRouter);

async function bootstrap() {
  // ✅ 1. Init DB FIRST
  await startServer();

  // ✅ 2. Start HTTP server
  const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

  // ✅ 3. Attach WS AFTER server is ready
  createWSServer(server);

  // ✅ 4. Graceful shutdown
  process.on("SIGINT", async () => {
    console.log("\n🛑 Shutting down gracefully...");
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  });
}

bootstrap();