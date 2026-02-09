import { Router, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

export const healthRouter = Router();

healthRouter.get('/', (_req: Request, res: Response) => {
  res.status(StatusCodes.OK).json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    service: 'api-server'
  });
});