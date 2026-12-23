import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { asyncHandler } from '../middleware/errorMiddleware.js';

export const JWT_OPTIONS = {
  issuer: 'portfolio-api',
  audience: 'portfolio-admin',
};

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    email.length > 254 ||
    password.length > 256
  ) {
    return res.status(400).json({ message: 'Valid email and password are required' });
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  const jwtSecret = process.env.JWT_SECRET;

  if (!adminEmail || !adminPassword || !jwtSecret) {
    return res.status(500).json({ message: 'Admin authentication is not configured on server' });
  }

  const emailMatches = safeEqual(email.trim().toLowerCase(), adminEmail.trim().toLowerCase());
  const passwordMatches = safeEqual(password, adminPassword);

  if (!emailMatches || !passwordMatches) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const token = jwt.sign({ email: adminEmail, role: 'admin' }, jwtSecret, {
    algorithm: 'HS256',
    expiresIn: '12h',
    ...JWT_OPTIONS,
  });

  res.json({
    token,
    admin: { email: adminEmail },
  });
});

export const verifyAdmin = (req, res) => {
  res.json({ valid: true, admin: { email: req.admin.email } });
};
