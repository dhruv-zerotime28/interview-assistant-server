import {
  createSession,
  handleStart,
  handleChunkMeta,
  handleBinary,
  handleEnd,
} from "./sessionHandlers.js";

export function handleConnection(ws: any) {
  const session = createSession();

  ws.on("message", (message: Buffer) => {
    try {
      const data = JSON.parse(message.toString());

      switch (data.type) {
        case "START":
          return handleStart(ws, data, session);

        case "CHUNK_META":
          return handleChunkMeta(ws, data, session);

        case "END":
          return handleEnd(ws, data, session);

        default:
          console.warn("Unknown type:", data.type);
      }
    } catch {
      // Not JSON → binary audio
      handleBinary(ws, message, session);
    }
  });

  ws.on("close", () => {
    console.log("Connection closed");
    if (session.writeStream) {
      session.writeStream.end();
    }
  });
}
