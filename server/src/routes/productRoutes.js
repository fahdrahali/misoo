import express from 'express';
import { body } from 'express-validator';

import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct
} from '../controllers/productController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { upload } from '../utils/upload.js';

const router = express.Router();

router.get('/', listProducts);
router.get('/:id', getProduct);

router.post(
  '/',
  authenticate,
  authorize('admin'),
  upload.single('image'),
  [
    body('name').notEmpty(),
    body('description').notEmpty(),
    body('price').isFloat({ min: 0 }),
    body('category').notEmpty(),
    body('inventory').isInt({ min: 0 })
  ],
  validateRequest,
  createProduct
);

router.put(
  '/:id',
  authenticate,
  authorize('admin'),
  upload.single('image'),
  validateRequest,
  updateProduct
);

router.delete('/:id', authenticate, authorize('admin'), deleteProduct);

export default router;
