import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';

// Import Routes (Using specific named exports)
import { healthRouter } from './routes/healthRouter';
import { authRouter } from './routes/authRouter';
import { transactionRouter } from './routes/transactionRouter';

const app: Application = express();

// Security & Parsing
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// Logging
app.use(requestLogger);

// Routes
app.use('/health', healthRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/transactions', transactionRouter);

// Global Error Handler (Must be last)
app.use(errorHandler);

export default app;