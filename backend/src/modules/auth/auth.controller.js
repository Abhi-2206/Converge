const asyncHandler = require('../../utils/asyncHandler');
const authService = require('./auth.service');
const {
  REFRESH_COOKIE_NAME,
  getRefreshCookieOptions,
  getClearRefreshCookieOptions,
} = require('../../utils/tokens');

const extractRequestMeta = (req) => ({
  userAgent: req.get('user-agent') || null,
  ipAddress: req.ip || null,
});

const extractRefreshToken = (req) =>
  req.cookies?.[REFRESH_COOKIE_NAME] || req.validated?.body?.refreshToken || null;

const sendAuthResponse = (res, statusCode, authResult) => {
  const data = {
    user: authResult.user,
    accessToken: authResult.accessToken,
  };

  if (authResult.clientType === 'MOBILE') {
    data.refreshToken = authResult.refreshToken;
  } else {
    res.cookie(REFRESH_COOKIE_NAME, authResult.refreshToken, getRefreshCookieOptions());
  }

  return res.status(statusCode).json({
    success: true,
    data,
  });
};

const register = asyncHandler(async (req, res) => {
  const payload = req.validated.body;
  const result = await authService.register({
    ...payload,
    ...extractRequestMeta(req),
  });
  return sendAuthResponse(res, 201, result);
});

const login = asyncHandler(async (req, res) => {
  const payload = req.validated.body;
  const result = await authService.login({
    ...payload,
    ...extractRequestMeta(req),
  });
  return sendAuthResponse(res, 200, result);
});

const refresh = asyncHandler(async (req, res) => {
  const rawRefreshToken = extractRefreshToken(req);
  const clientType = req.validated?.body?.clientType;

  const result = await authService.refreshSession({
    rawRefreshToken,
    clientType,
    ...extractRequestMeta(req),
  });
  return sendAuthResponse(res, 200, result);
});

const logout = asyncHandler(async (req, res) => {
  const rawRefreshToken = extractRefreshToken(req);
  await authService.logout({ rawRefreshToken });

  res.clearCookie(REFRESH_COOKIE_NAME, getClearRefreshCookieOptions());
  return res.status(200).json({
    success: true,
    data: { message: 'Logged out successfully' },
  });
});

const logoutAll = asyncHandler(async (req, res) => {
  const result = await authService.logoutAll(req.user.id);

  res.clearCookie(REFRESH_COOKIE_NAME, getClearRefreshCookieOptions());
  return res.status(200).json({
    success: true,
    data: {
      message: 'All sessions revoked successfully',
      revokedSessions: result.revokedSessions,
    },
  });
});

const me = asyncHandler(async (req, res) => {
  const user = await authService.getProfile(req.user.id);
  return res.status(200).json({
    success: true,
    data: { user },
  });
});

module.exports = {
  register,
  login,
  refresh,
  logout,
  logoutAll,
  me,
};
