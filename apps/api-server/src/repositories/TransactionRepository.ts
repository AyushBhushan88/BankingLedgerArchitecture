import { prisma } from '../config/db';
import { Transaction, Prisma } from '@prisma/client';

export class TransactionRepository {
  
  // Atomic Transfer: Deduct from Sender, Add to Receiver, Create Record
  async createTransfer(
    fromAccountId: string,
    toAccountId: string,
    amount: number,
    memo?: string
  ): Promise<Transaction> {
    
    return prisma.$transaction(async (tx) => {
      // 1. Check Sender Balance (Row Locking logic is handled by Prisma's isolation level)
      const sender = await tx.account.findUniqueOrThrow({ 
        where: { id: fromAccountId } 
      });

      if (sender.balance.lt(amount)) {
        throw new Error("Insufficient funds"); // Will be caught by service
      }

      // 2. Deduct from Sender
      await tx.account.update({
        where: { id: fromAccountId },
        data: { balance: { decrement: amount } },
      });

      // 3. Add to Receiver
      await tx.account.update({
        where: { id: toAccountId },
        data: { balance: { increment: amount } },
      });

      // 4. Create Transaction Record
      return tx.transaction.create({
        data: {
          amount,
          type: 'TRANSFER',
          status: 'COMPLETED',
          fromAccountId,
          toAccountId,
          memo,
        },
      });
    });
  }

  // Get History for a specific account
  async getHistory(accountId: string) {
    return prisma.transaction.findMany({
      where: {
        OR: [
          { fromAccountId: accountId },
          { toAccountId: accountId },
        ],
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
      include: {
        fromAccount: { select: { user: { select: { name: true, email: true } } } },
        toAccount:   { select: { user: { select: { name: true, email: true } } } },
      }
    });
  }
}