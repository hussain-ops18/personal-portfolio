import jwt from 'jsonwebtoken';
import { JWT_OPTIONS } from '../controllers/authController.js';

/**
 * Verifies the Bearer JWT token for single-owner admin routes.
 */
export function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  const token = authHeader.slice(7).trim();
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return res.status(500).json({ message: 'Server JWT_SECRET is not configured' });
  }

  try {
    const payload = jwt.verify(token, secret, {
      algorithms: ['HS256'],
      ...JWT_OPTIONS,
    });
    if (payload.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    req.admin = payload;
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}
