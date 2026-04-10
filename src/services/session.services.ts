import { prisma } from "../db/dbStart.js";
import { ExperienceLevel } from "@prisma/client";
import { CreateSessionInput } from "../types/session.types.js";

// ✅ Function using the interface
export const createNewSessionService = async (
  sessionData: CreateSessionInput,
) => {
  const { candidateName, roleId, level, meetingLink } = sessionData;

  try {
    console.log("Starting session for:", {
      candidateName,
      roleId,
      level,
      meetingLink,
    });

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

export const getSessionByIdService = async (sessionId: number) => {
  try {
    const session = await prisma.interviewSession.findUnique({
      where: { id: sessionId },
      include: {
        role: true,
        finalEvaluation: true,
      },
    });
    return session;
  } catch (error) {
    console.error("Error retrieving session by ID:", error);
    throw new Error("Failed to retrieve session");
  }
};

export const getAllSessionsService = async (query: any) => {
  try {
    const { search, role, level, from, to, cursor } = query;
    console.log("Query parameters:", { search, role, level, from, to, cursor });
    const PAGE_SIZE = 15;

    // ✅ Fix date handling
    const fromDate = from ? new Date(from) : undefined;

    const toDate = to
      ? (() => {
          const d = new Date(to);
          d.setHours(23, 59, 59, 999); // 👈 include full day
          return d;
        })()
      : undefined;

    const where = {
      ...(search && {
        candidateName: {
          contains: search,
          mode: "insensitive",
        },
      }),

      ...(level && { level }),

      // ✅ safer role filter
      ...(role && {
        role: {
          name: {
            contains: role, // 👈 better UX than equals
            mode: "insensitive",
          },
        },
      }),

      ...(fromDate || toDate
        ? {
            createdAt: {
              ...(fromDate && { gte: fromDate }),
              ...(toDate && { lte: toDate }),
            },
          }
        : {}),
    };

    const sessions = await prisma.interviewSession.findMany({
      where,

      include: {
        role: true,
        finalEvaluation: true,
      },

      orderBy: [{ createdAt: "desc" }, { id: "desc" }],

      take: PAGE_SIZE,

      ...(cursor &&
        !isNaN(Number(cursor)) && {
          cursor: { id: Number(cursor) },
          skip: 1,
        }),
    });

    const finalData = {
      data: sessions.map((s) => ({
        id: s.id,
        candidateName: s.candidateName,
        role: s.role?.name ?? "Unknown",
        level: s.level,
        createdAt: s.createdAt,

        // ✅ FIXED
        overallScore: s.finalEvaluation?.overallScore ?? 0,
        verdict: s.finalEvaluation?.verdict ?? "UNKNOWN",
      })),
      nextCursor:
        sessions.length === PAGE_SIZE ? sessions[sessions.length - 1].id : null, // 👈 prevents useless calls
    };

    // console.log("Sessions retrieved:", finalData);
    return finalData;
  } catch (error) {
    console.error("Error retrieving all sessions:", error);
    throw new Error("Failed to retrieve sessions");
  }
};

export const getQuestionIdsService = async (sessionId: number) => {
  try {
    const session = await prisma.interviewSession.findUnique({
      where: { id: sessionId },
      select: {
        answers: {
          select: {
            questionId: true,
          },
        },
      },
    });
    console.log(
      "Question IDs retrieved for session ID",
      sessionId,
      ":",
      session?.answers,
    );
    return session?.answers.map((a) => a.questionId) || [];
  } catch (error) {
    console.error("Error retrieving question IDs:", error);
    throw new Error("Failed to retrieve question IDs");
  }
};
