import { PrismaClient, ExperienceLevel } from "@prisma/client"
import { prisma } from "../src/db/dbStart"

async function main() {
  // 🔹 1. Create Roles
  const rolesData = [
    "Frontend Engineer",
    "Backend Engineer",
    "Full Stack Engineer",
    "DevOps Engineer",
    "DSA",
  ]

  await prisma.role.createMany({
    data: rolesData.map((name) => ({ name })),
    skipDuplicates: true,
  })

  const roles = await prisma.role.findMany()

  const roleMap = Object.fromEntries(
    roles.map((r) => [r.name, r.id])
  )

  // 🔹 2. Questions Data
  const questionsData: {
    role: string
    level: ExperienceLevel
    questions: string[]
  }[] = [
    {
      role: "Frontend Engineer",
      level: ExperienceLevel.MID,
      questions: [
        "Explain the virtual DOM and how React uses it.",
        "What are React hooks? Explain useEffect.",
        "Controlled vs uncontrolled components.",
        "What is memoization in React?",
        "Explain event delegation in JavaScript.",
        "What are closures?",
        "Difference between var, let, const.",
        "Explain browser rendering pipeline.",
        "What is code splitting?",
        "Explain hydration in SSR.",
      ],
    },
    {
      role: "Backend Engineer",
      level: ExperienceLevel.MID,
      questions: [
        "REST vs GraphQL.",
        "What is middleware in Express?",
        "How do you handle authentication?",
        "Explain database indexing.",
        "SQL vs NoSQL.",
        "What is connection pooling?",
        "How do you implement rate limiting?",
        "Explain transactions.",
        "Caching strategies.",
        "Design scalable APIs.",
      ],
    },
    {
      role: "Full Stack Engineer",
      level: ExperienceLevel.MID,
      questions: [
        "Explain request lifecycle end-to-end.",
        "State management across FE & BE.",
        "How JWT works?",
        "Design a login system.",
        "Microservices vs monolith.",
        "Optimize full stack performance.",
        "SSR vs CSR.",
        "API versioning.",
        "Structure large applications.",
        "CI/CD basics.",
      ],
    },
    {
      role: "DevOps Engineer",
      level: ExperienceLevel.MID,
      questions: [
        "What is CI/CD?",
        "Explain Docker.",
        "What is Kubernetes?",
        "How does load balancing work?",
        "Infrastructure as Code.",
        "Blue-green deployment.",
        "System monitoring strategies.",
        "Auto-scaling.",
        "Logging strategies.",
        "Reverse proxy.",
      ],
    },
    {
      role: "DSA",
      level: ExperienceLevel.MID,
      questions: [
        "Time and space complexity.",
        "What is a hash table?",
        "Recursion vs iteration.",
        "Dynamic programming.",
        "Stack vs queue.",
        "Binary search.",
        "What is a graph?",
        "DFS vs BFS.",
        "Heap data structure.",
        "Solve two-sum problem.",
      ],
    },
  ]

  // 🔹 3. Insert Questions
  for (const block of questionsData) {
    const roleId = roleMap[block.role]

    for (const text of block.questions) {
      await prisma.question.create({
        data: {
          roleId,
          level: block.level,
          text,
        },
      })
    }
  }

  console.log("✅ Seed completed")
}

main()
  .catch((e) => {
    console.error(e)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })