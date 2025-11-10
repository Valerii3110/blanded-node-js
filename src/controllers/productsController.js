import { Product } from '../models/product.js';
//* Отримання всіх нотаток
export const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId);

    if (!product) {
      // Якщо продукт не знайдено
      throw createHttpError(404, 'Product not found');
    }

    // Відповідь зі статусом 200 і об'єкт продукту
    res.status(200).json(product);
  } catch (error) {
    next(error); // Передаємо помилку у middleware обробки помилок
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const { name, price, category, description } = req.body;

    // Перевірка обов'язкових полів
    if (!name || !price || !category) {
      throw createHttpError(400, "name, price та category обов'язкові");
    }

    const newProduct = await Product.create({ name, price, category, description });

    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
};
