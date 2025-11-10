import { Product } from '../models/product.js';
import createHttpError from 'http-errors';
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

export const updateProductById = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const updates = req.body;

    // Шукаємо і оновлюємо продукт
    const updatedProduct = await Product.findByIdAndUpdate(productId, updates, {
      new: true, // повертає вже оновлений об'єкт
      runValidators: true, // перевірка валідності полів згідно зі схемою
    });

    if (!updatedProduct) {
      // Якщо продукт не знайдено
      throw createHttpError(404, 'Product not found');
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    next(error);
  }
};

// Видалення продукту по ID
export const deleteProductById = async (req, res, next) => {
  try {
    const { productId } = req.params;

    // Шукаємо і видаляємо продукт
    const deletedProduct = await Product.findByIdAndDelete(productId);

    if (!deletedProduct) {
      // Якщо продукт не знайдено
      throw createHttpError(404, 'Note not found');
    }

    res.status(200).json(deletedProduct);
  } catch (error) {
    next(error);
  }
};
