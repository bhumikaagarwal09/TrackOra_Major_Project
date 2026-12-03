// @ts-ignore Prisma Client is generated during project setup.
import { PrismaClient } from "@prisma/client";

const nodeProcess = (globalThis as typeof globalThis & {
  process?: { env?: { NODE_ENV?: string } };
}).process;

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["error"],
  });

if (nodeProcess?.env?.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
} 