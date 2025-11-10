import { Router } from 'express';
import router from '../routes/productsRoutes';

router = Router();
router.get('/products', getAllProducts);
router.get('/products/:productId', getProductById);

export default router;
