import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getUsersService = async () => {
  return prisma.user.findMany();
};

export const createUserService = async (email: string, name?: string) => {
  return prisma.user.create({
    data: { email, name },
  });
};
