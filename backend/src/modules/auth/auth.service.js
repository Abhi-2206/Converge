const bcrypt = require('bcrypt');
const { prisma } = require('../../config/prisma');
const AppError = require('../../utils/AppError');
const {
  generateRefreshToken,
  hashToken,
  signAccessToken,
  getRefreshExpiryDate,
  sanitizeUser,
} = require('../../utils/tokens');

const BCRYPT_ROUNDS = 12;

const createSessionAndTokens = async (tx, user, { clientType, userAgent, ipAddress }) => {
  const rawRefreshToken = generateRefreshToken();
  const tokenHash = hashToken(rawRefreshToken);

  const session = await tx.refreshSession.create({
    data: {
      userId: user.id,
      tokenHash,
      deviceType: clientType,
      userAgent: userAgent || null,
      ipAddress: ipAddress || null,
      expiresAt: getRefreshExpiryDate(),
    },
  });

  const accessToken = signAccessToken({
    userId: user.id,
    role: user.role,
    sessionId: session.id,
  });

  return {
    user: sanitizeUser(user),
    accessToken,
    refreshToken: rawRefreshToken,
    session,
    clientType: session.deviceType,
  };
};

const register = async ({ name, email, password, role, clientType, userAgent, ipAddress }) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new AppError('An account with this email already exists', 409, 'EMAIL_EXISTS');
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        name,
        email,
        passwordHash,
        role,
      },
    });

    return createSessionAndTokens(tx, user, { clientType, userAgent, ipAddress });
  });
};

const login = async ({ email, password, clientType, userAgent, ipAddress }) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
  }

  if (!user.isActive) {
    throw new AppError('This account has been deactivated', 403, 'ACCOUNT_DISABLED');
  }

  return prisma.$transaction((tx) =>
    createSessionAndTokens(tx, user, { clientType, userAgent, ipAddress })
  );
};

const refreshSession = async ({ rawRefreshToken, clientType, userAgent, ipAddress }) => {
  if (!rawRefreshToken) {
    throw new AppError('Refresh token is required', 401, 'REFRESH_TOKEN_MISSING');
  }

  const tokenHash = hashToken(rawRefreshToken);
  const existing = await prisma.refreshSession.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!existing) {
    throw new AppError('Invalid refresh token', 401, 'INVALID_REFRESH_TOKEN');
  }

  if (existing.revokedAt) {
    // Reuse of a rotated/revoked token indicates potential theft; revoke all active sessions.
    await prisma.refreshSession.updateMany({
      where: { userId: existing.userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    throw new AppError(
      'Refresh token reuse detected. All sessions have been revoked.',
      401,
      'TOKEN_REUSE_DETECTED'
    );
  }

  if (existing.expiresAt <= new Date()) {
    await prisma.refreshSession.update({
      where: { id: existing.id },
      data: { revokedAt: new Date() },
    });
    throw new AppError('Refresh token has expired', 401, 'REFRESH_TOKEN_EXPIRED');
  }

  if (!existing.user || !existing.user.isActive) {
    await prisma.refreshSession.update({
      where: { id: existing.id },
      data: { revokedAt: new Date() },
    });
    throw new AppError('This account has been deactivated', 403, 'ACCOUNT_DISABLED');
  }

  const resolvedClientType = clientType || existing.deviceType || 'WEB';

  return prisma.$transaction(async (tx) => {
    const nextAuth = await createSessionAndTokens(tx, existing.user, {
      clientType: resolvedClientType,
      userAgent,
      ipAddress,
    });

    await tx.refreshSession.update({
      where: { id: existing.id },
      data: {
        revokedAt: new Date(),
        replacedBySessionId: nextAuth.session.id,
      },
    });

    return nextAuth;
  });
};

const logout = async ({ rawRefreshToken }) => {
  if (!rawRefreshToken) {
    return;
  }

  await prisma.refreshSession.updateMany({
    where: {
      tokenHash: hashToken(rawRefreshToken),
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });
};

const logoutAll = async (userId) => {
  const result = await prisma.refreshSession.updateMany({
    where: {
      userId,
      revokedAt: null,
    },
    data: {
      revokedAt: new Date(),
    },
  });

  return { revokedSessions: result.count };
};

const getProfile = async (userId) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new AppError('User not found', 404, 'USER_NOT_FOUND');
  }
  return sanitizeUser(user);
};

module.exports = {
  register,
  login,
  refreshSession,
  logout,
  logoutAll,
  getProfile,
};
