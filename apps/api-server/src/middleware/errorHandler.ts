import { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ZodError } from 'zod';
import { AppError } from '../services/AuthService';
import { logger } from '../config/logger';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  
  // 1. Zod Validation Errors (400)
  if (err instanceof ZodError) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      message: 'Validation failed',
      errors: err.errors.map(e => ({ field: e.path.join('.'), message: e.message }))
    });
  }

  // 2. Custom App Logic Errors (e.g. 401, 404, 409)
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message
    });
  }

  // 3. Database Errors (Prisma Unique Constraint)
  if (err.code === 'P2002') {
    return res.status(StatusCodes.CONFLICT).json({
      success: false,
      message: 'Resource already exists (e.g. email)'
    });
  }

  // 4. Unknown Server Errors (500)
  logger.error(err, 'Unhandled Exception');
  return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    success: false,
    message: 'Internal Server Error'
  });
};