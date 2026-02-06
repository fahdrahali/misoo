import bcrypt from 'bcryptjs';

import User from '../models/User.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/tokens.js';

const setRefreshCookie = (res, token, isSecure) => {
  res.cookie('refreshToken', token, {
    httpOnly: true,
    sameSite: 'strict',
    secure: isSecure,
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
};

export const register = (config) => async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });
    const accessToken = generateAccessToken(user, config);
    const refreshToken = generateRefreshToken(user, config);
    user.refreshToken = refreshToken;
    await user.save();
    setRefreshCookie(res, refreshToken, config.isSecureCookie);
    return res.status(201).json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      accessToken,
      refreshToken
    });
  } catch (error) {
    return next(error);
  }
};

export const login = (config) => async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const accessToken = generateAccessToken(user, config);
    const refreshToken = generateRefreshToken(user, config);
    user.refreshToken = refreshToken;
    await user.save();
    setRefreshCookie(res, refreshToken, config.isSecureCookie);
    return res.json({
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      accessToken,
      refreshToken
    });
  } catch (error) {
    return next(error);
  }
};

export const refresh = (config) => async (req, res, next) => {
  try {
    const token = req.body.refreshToken || req.cookies.refreshToken;
    if (!token) {
      return res.status(401).json({ message: 'Missing refresh token' });
    }
    const payload = verifyRefreshToken(token, config);
    const user = await User.findById(payload.sub);
    if (!user || user.refreshToken !== token) {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }
    const accessToken = generateAccessToken(user, config);
    return res.json({ accessToken });
  } catch (error) {
    return next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (user) {
      user.refreshToken = null;
      await user.save();
    }
    res.clearCookie('refreshToken');
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash -refreshToken');
    return res.json(user);
  } catch (error) {
    return next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const updates = {
      name: req.body.name,
      address: req.body.address
    };
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select(
      '-passwordHash -refreshToken'
    );
    return res.json(user);
  } catch (error) {
    return next(error);
  }
};
