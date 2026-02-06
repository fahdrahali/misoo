import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

export const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart) {
      return res.json({ items: [] });
    }
    return res.json(cart);
  } catch (error) {
    return next(error);
  }
};

export const upsertCart = async (req, res, next) => {
  try {
    const { items } = req.body;
    const productIds = items.map((item) => item.product);
    const products = await Product.find({ _id: { $in: productIds } });
    const itemsWithQty = items.map((item) => ({
      product: item.product,
      quantity: Math.min(item.quantity, products.find((p) => p.id === item.product)?.inventory || 0)
    }));
    const cart = await Cart.findOneAndUpdate(
      { user: req.user.id },
      { items: itemsWithQty },
      { new: true, upsert: true }
    ).populate('items.product');
    return res.json(cart);
  } catch (error) {
    return next(error);
  }
};
