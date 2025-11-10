import { Router } from 'express';

import {
  createProduct,
  deleteProductById,
  getAllProducts,
  getProductById,
  updateProductById,
} from '../controllers/productsController.js';

const router = Router();
router.get('/products', getAllProducts);
router.get('/products/:productId', getProductById);
router.post('/products', createProduct);
router.patch('/products/:productId', updateProductById);
router.delete('products/:productId', deleteProductById);

export default router;
