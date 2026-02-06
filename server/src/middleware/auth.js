import jwt from 'jsonwebtoken';

const resolveConfig = (config) => ({
  accessSecret: config?.accessSecret || process.env.JWT_ACCESS_SECRET
});

export const authenticate = (config) => (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing access token' });
  }
  const token = authHeader.split(' ')[1];
  const resolved = resolveConfig(config);
  try {
    const payload = jwt.verify(token, resolved.accessSecret);
    req.user = { id: payload.sub, role: payload.role };
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user?.role)) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  return next();
};
