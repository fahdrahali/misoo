import express from 'express';
import { body } from 'express-validator';

import { getProfile, login, logout, refresh, register, updateProfile } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const authRoutes = (config) => {
  const router = express.Router();

  router.post(
    '/register',
    [
      body('name').trim().notEmpty(),
      body('email').isEmail(),
      body('password').isLength({ min: 6 })
    ],
    validateRequest,
    register(config)
  );

  router.post(
    '/login',
    [body('email').isEmail(), body('password').notEmpty()],
    validateRequest,
    login(config)
  );

  router.post('/refresh', refresh(config));
  router.post('/logout', authenticate(config), logout);
  router.get('/me', authenticate(config), getProfile);
  router.put('/me', authenticate(config), updateProfile);

  return router;
};

export default authRoutes;
