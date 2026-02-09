import { TransactionRepository } from '../repositories/TransactionRepository';
import { prisma } from '../config/db';
import { AppError } from './AuthService'; // Reuse error class
import { StatusCodes } from 'http-status-codes';

export class TransactionService {
  private txnRepo: TransactionRepository;

  constructor() {
    this.txnRepo = new TransactionRepository();
  }

  async transfer(userId: string, toEmail: string, amount: number, memo?: string) {
    // 1. Get Sender's Account
    // (In a real app, user might have multiple accounts. We pick the first one for MVP)
    const senderAccount = await prisma.account.findFirst({
      where: { userId },
    });

    if (!senderAccount) {
      throw new AppError("User has no account", StatusCodes.BAD_REQUEST);
    }

    // 2. Find Receiver by Email
    const receiverUser = await prisma.user.findUnique({
      where: { email: toEmail },
      include: { accounts: true }
    });

    if (!receiverUser || receiverUser.accounts.length === 0) {
      throw new AppError("Recipient not found", StatusCodes.NOT_FOUND);
    }

    const receiverAccount = receiverUser.accounts[0]; // Pick first account

    // 3. Prevent Self-Transfer
    if (senderAccount.id === receiverAccount.id) {
      throw new AppError("Cannot transfer to self", StatusCodes.BAD_REQUEST);
    }

    // 4. Execute Atomic Transaction
    try {
      const txn = await this.txnRepo.createTransfer(
        senderAccount.id,
        receiverAccount.id,
        amount,
        memo
      );
      return txn;
    } catch (error: any) {
      if (error.message === "Insufficient funds") {
        throw new AppError("Insufficient funds", StatusCodes.BAD_REQUEST);
      }
      throw error;
    }
  }

  async getMyHistory(userId: string) {
    const account = await prisma.account.findFirst({ where: { userId } });
    if (!account) return [];
    return this.txnRepo.getHistory(account.id);
  }
}