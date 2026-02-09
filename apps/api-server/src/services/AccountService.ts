import { prisma } from '../config/db';

export const createInitialAccount = async (userId: string) => {
  return prisma.account.create({
    data: {
      userId,
      balance: 1000.00, // Give them $1000 start bonus
      currency: 'USD'
    }
  });
};