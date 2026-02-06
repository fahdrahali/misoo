import express from 'express';
import { body } from 'express-validator';

import {
  createOrder,
  getAnalytics,
  getOrder,
  listMyOrders,
  listOrders,
  updateOrderStatus
} from '../controllers/orderController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';

const orderRoutes = (config) => {
  const router = express.Router();

  router.post(
    '/',
    authenticate(config),
    [
      body('shippingAddress.line1').notEmpty(),
      body('shippingAddress.city').notEmpty(),
      body('shippingAddress.postalCode').notEmpty(),
      body('shippingAddress.country').notEmpty()
    ],
    validateRequest,
    createOrder(config)
  );

  router.get('/', authenticate(config), authorize('admin'), listOrders);
  router.get('/my', authenticate(config), listMyOrders);
  router.get('/analytics/summary', authenticate(config), authorize('admin'), getAnalytics);
  router.get('/:id', authenticate(config), getOrder);
  router.put(
    '/:id/status',
    authenticate(config),
    authorize('admin'),
    [body('status').notEmpty()],
    validateRequest,
    updateOrderStatus
  );

  return router;
};

export default orderRoutes;
