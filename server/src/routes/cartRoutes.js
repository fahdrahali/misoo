import express from 'express';
import { body } from 'express-validator';

import { getCart, upsertCart } from '../controllers/cartController.js';
import { authenticate } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const router = express.Router();

router.get('/', authenticate, getCart);

router.post(
  '/',
  authenticate,
  [body('items').isArray({ min: 1 }), body('items.*.product').isMongoId(), body('items.*.quantity').isInt({ min: 1 })],
  validateRequest,
  upsertCart
);

export default router;
