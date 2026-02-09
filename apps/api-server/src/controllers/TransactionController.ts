import { Request, Response, NextFunction } from 'express';
import { TransactionService } from '../services/TransactionService';
import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

const txnService = new TransactionService();

// Validation Schema
const transferSchema = z.object({
  recipientEmail: z.string().email(),
  amount: z.number().positive().min(0.01),
  // FIX: .max() must come BEFORE .optional()
  memo: z.string().max(255).optional(),
});

export const TransactionController = {
  
  createTransfer: async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Ensure user is authenticated
      if (!req.user?.id) {
        res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
        return;
      }

      // 1. Validate Input
      const { recipientEmail, amount, memo } = transferSchema.parse(req.body);
      
      // 2. Process Transfer
      const transaction = await txnService.transfer(
        req.user.id,
        recipientEmail,
        amount,
        memo
      );

      // 3. Return Result
      res.status(StatusCodes.CREATED).json({
        success: true,
        message: 'Transfer successful',
        data: transaction
      });
    } catch (err) { next(err); }
  },

  getHistory: async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user?.id) {
        res.status(StatusCodes.UNAUTHORIZED).json({ message: "Unauthorized" });
        return;
      }
      
      const history = await txnService.getMyHistory(req.user.id);
      
      res.status(StatusCodes.OK).json({
        success: true,
        data: history
      });
    } catch (err) { next(err); }
  }
};