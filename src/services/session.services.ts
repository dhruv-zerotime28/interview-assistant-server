import { prisma } from "../db/dbStart.js";
import { ExperienceLevel } from "@prisma/client";
import { CreateSessionInput } from "../types/session.types.js";


// ✅ Function using the interface
export const createNewSessionService = async (sessionData: CreateSessionInput) => {
  const { candidateName, roleId, level, meetingLink } = sessionData;

  try {
    console.log("Starting session for:", { candidateName, roleId, level, meetingLink });

    const session = await prisma.interviewSession.create({
      data: {
        candidateName,
        roleId,
        level,
        meetingLink,
      },
    });

    console.log("Session created with ID:", session);
    return session;
  } catch (error) {
    console.error("Error creating new session:", error);
    throw new Error("Failed to start session");
  }
};

