import { Router } from 'express';
import { TransactionController } from '../controllers/TransactionController';
import { authenticate } from '../middleware/auth';

export const transactionRouter = Router();

// All transaction routes require login
transactionRouter.use(authenticate);

transactionRouter.post('/send', TransactionController.createTransfer);
transactionRouter.get('/history', TransactionController.getHistory);