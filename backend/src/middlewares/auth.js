const { prisma } = require('../config/prisma');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { verifyAccessToken, sanitizeUser } = require('../utils/tokens');

const authenticate = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Authentication required', 401, 'UNAUTHORIZED');
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new AppError('Authentication required', 401, 'UNAUTHORIZED');
  }

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new AppError('Access token has expired', 401, 'ACCESS_TOKEN_EXPIRED');
    }
    throw new AppError('Invalid access token', 401, 'INVALID_ACCESS_TOKEN');
  }

  const session = await prisma.refreshSession.findUnique({
    where: { id: payload.sessionId },
    include: { user: true },
  });

  if (
    !session ||
    session.revokedAt ||
    session.expiresAt <= new Date() ||
    !session.user ||
    session.userId !== payload.sub
  ) {
    throw new AppError('Session is no longer valid', 401, 'SESSION_INVALID');
  }

  if (!session.user.isActive) {
    throw new AppError('This account has been deactivated', 403, 'ACCOUNT_DISABLED');
  }

  req.user = sanitizeUser(session.user);
  req.sessionId = session.id;
  return next();
});

const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    return next(new AppError('Authentication required', 401, 'UNAUTHORIZED'));
  }

  if (!allowedRoles.includes(req.user.role)) {
    return next(new AppError('You do not have permission to perform this action', 403, 'FORBIDDEN'));
  }

  return next();
};

module.exports = {
  authenticate,
  authorize,
};
