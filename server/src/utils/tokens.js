import jwt from 'jsonwebtoken';

export const generateAccessToken = (user, config) =>
  jwt.sign({ sub: user._id.toString(), role: user.role }, config.accessSecret, {
    expiresIn: config.accessExpiresIn
  });

export const generateRefreshToken = (user, config) =>
  jwt.sign({ sub: user._id.toString() }, config.refreshSecret, {
    expiresIn: config.refreshExpiresIn
  });

export const verifyRefreshToken = (token, config) =>
  jwt.verify(token, config.refreshSecret);
