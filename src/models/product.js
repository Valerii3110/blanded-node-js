//* src/models/product.js */
import mongoose from 'mongoose';

//* Модель продукту
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: ['books', 'electronics', 'clothing', 'other'],
      required: true,
      default: 'other',
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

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

export const Product = mongoose.model('Product', productSchema);
