import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client"

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });

const prisma = new PrismaClient({ adapter });

export async function startServer() {
  try {
    await prisma.$connect();
  } catch (error) {
    console.error("Failed to connect to DB:", error);
    process.exit(1);
  }
}


export async function disconnectDatabase() {
  await prisma.$disconnect();
}

export { prisma };