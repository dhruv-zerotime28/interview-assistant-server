import { prisma } from "../db/dbStart.js";

export const getAllRoles = async () => {
  try {
    const roles = await prisma.role.findMany();
    return roles;
  } catch (error) {
    console.error("Error fetching all roles:", error);
    throw error;
  }
};