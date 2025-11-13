    import jwt from 'jsonwebtoken';
import { config } from '../config/environment';

export function generateAccessToken(payload: any): string {
  return jwt.sign(payload, config.jwtSecret, { expiresIn: '8h' });
}

export function generateRefreshToken(payload: any): string {
  return jwt.sign(payload, config.jwtRefreshSecret, { expiresIn: '7d' });
}

export function verifyRefreshToken(token: string): any {
  try {
    return jwt.verify(token, config.jwtRefreshSecret);
  } catch (error) {
    throw new Error('Refresh token inválido');
  }
}