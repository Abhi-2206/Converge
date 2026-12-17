const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const env = require('../config/env');

const REFRESH_COOKIE_NAME = 'converge_refresh_token';
const REFRESH_COOKIE_PATH = '/api/v1/auth';

const generateRefreshToken = () => crypto.randomBytes(48).toString('hex');

const hashToken = (token) =>
  crypto.createHash('sha256').update(token).digest('hex');

const signAccessToken = ({ userId, role, sessionId }) =>
  jwt.sign(
    {
      sub: userId,
      role,
      sessionId,
    },
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.JWT_ACCESS_EXPIRES_IN }
  );

const verifyAccessToken = (token) => jwt.verify(token, env.JWT_ACCESS_SECRET);

const getRefreshExpiryDate = () =>
  new Date(Date.now() + env.JWT_REFRESH_EXPIRES_DAYS * 24 * 60 * 60 * 1000);

const getRefreshCookieOptions = () => ({
  httpOnly: true,
  secure: env.COOKIE_SECURE || env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: REFRESH_COOKIE_PATH,
  maxAge: env.JWT_REFRESH_EXPIRES_DAYS * 24 * 60 * 60 * 1000,
});

const getClearRefreshCookieOptions = () => ({
  httpOnly: true,
  secure: env.COOKIE_SECURE || env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: REFRESH_COOKIE_PATH,
});

const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  isActive: user.isActive,
  isVerified: user.isVerified,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

module.exports = {
  REFRESH_COOKIE_NAME,
  generateRefreshToken,
  hashToken,
  signAccessToken,
  verifyAccessToken,
  getRefreshExpiryDate,
  getRefreshCookieOptions,
  getClearRefreshCookieOptions,
  sanitizeUser,
};
