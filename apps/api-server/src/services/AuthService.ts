import { createInitialAccount } from './AccountService';
import { UserRepository } from '../repositories/UserRepository';
import { hashPassword, comparePassword, generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/authUtils';
import { User } from '@prisma/client';
import { StatusCodes } from 'http-status-codes';

// Custom Error Class for operational errors
export class AppError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class AuthService {
  private userRepo: UserRepository;

  constructor() {
    this.userRepo = new UserRepository();
  }

  // 1. REGISTER
  async register(email: string, password: string, name: string) {
    const exists = await this.userRepo.exists(email);
    if (exists) {
      throw new AppError('Email already registered', StatusCodes.CONFLICT);
    }

    const hashedPassword = await hashPassword(password);
    
    const user = await this.userRepo.create({
      email,
      password: hashedPassword, // Store hash
      name,
    });

    await createInitialAccount(user.id);
    return this.generateTokens(user.id);
  }

  // 2. LOGIN
  async login(email: string, password: string) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new AppError('Invalid email or password', StatusCodes.UNAUTHORIZED);
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      throw new AppError('Invalid email or password', StatusCodes.UNAUTHORIZED);
    }

    await createInitialAccount(user.id);
    return this.generateTokens(user.id);
  }

  // 3. GET CURRENT USER (/me)
  async getCurrentUser(userId: string) {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new AppError('User not found', StatusCodes.NOT_FOUND);
    }

    // Sanitize: Return everything EXCEPT password
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  // 4. REFRESH TOKEN
  async refresh(token: string) {
    const userId = verifyRefreshToken(token);
    if (!userId) {
      throw new AppError('Invalid refresh token', StatusCodes.UNAUTHORIZED);
    }

    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw new AppError('User access revoked', StatusCodes.UNAUTHORIZED);
    }

    return { accessToken: generateAccessToken(user.id) };
  }

  private generateTokens(userId: string) {
    return {
      accessToken: generateAccessToken(userId),
      refreshToken: generateRefreshToken(userId),
    };
  }
}