import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/AuthService';
import { StatusCodes } from 'http-status-codes';
import { z } from 'zod';

const authService = new AuthService();

// Validation Schemas
const registerSchema = z.object({
  email: z.string().email({ message: "Invalid email format" }),
  password: z.string().min(8, { message: "Password must be at least 8 chars" }),
  name: z.string().min(2, { message: "Name must be at least 2 chars" }),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const AuthController = {
  
  register: async (req: Request, res: Response, next: NextFunction) => {
    try {
      // 1. Validate Input
      const { email, password, name } = registerSchema.parse(req.body);
      
      // 2. Call Service
      const { accessToken, refreshToken } = await authService.register(email, password, name);
      
      // 3. Set Cookie
      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      // 4. Return Success
      res.status(StatusCodes.CREATED).json({ 
        success: true, 
        message: 'Account created successfully',
        accessToken 
      });
    } catch (err) { next(err); }
  },

  login: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = loginSchema.parse(req.body);
      const { accessToken, refreshToken } = await authService.login(email, password);

      res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.status(StatusCodes.OK).json({ success: true, accessToken });
    } catch (err) { next(err); }
  },

  me: async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user?.id) throw new Error("Unauthorized");
      
      const user = await authService.getCurrentUser(req.user.id);
      res.status(StatusCodes.OK).json({ success: true, user });
    } catch (err) { next(err); }
  },

  refresh: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.cookies.refreshToken;
      if (!token) return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'No refresh token' });

      const { accessToken } = await authService.refresh(token);
      res.status(StatusCodes.OK).json({ success: true, accessToken });
    } catch (err) { next(err); }
  },

  logout: (req: Request, res: Response) => {
    res.clearCookie('refreshToken');
    res.status(StatusCodes.OK).json({ success: true, message: 'Logged out successfully' });
  }
};