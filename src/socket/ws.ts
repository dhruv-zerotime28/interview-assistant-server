import { WebSocketServer } from "ws"
import { handleConnection } from "./handlesConnection"
import { Server } from "http";

export function createWSServer(server: Server) {
  const wss = new WebSocketServer({ server })

  wss.on("connection", (ws) => {
    console.log("Client connected")
    handleConnection(ws)
  })

  console.log(`WS running on ws://localhost:${server}`)
}