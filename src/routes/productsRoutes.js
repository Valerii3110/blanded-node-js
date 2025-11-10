import { Router } from 'express';
import { getAllProducts } from '../controllers/productsController.js';

// Створюємо новий роутер
const router = Router();

// Додаємо маршрут
router.get('/products', getAllProducts);

// Експортуємо роутер
export default router;
