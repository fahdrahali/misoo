import Stripe from 'stripe';

import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

export const createOrder = (config) => async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const items = cart.items.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const stripe = new Stripe(config.stripeSecretKey);
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100),
      currency: 'usd',
      metadata: { userId: req.user.id }
    });

    const order = await Order.create({
      user: req.user.id,
      items,
      total,
      status: 'paid',
      shippingAddress: req.body.shippingAddress,
      paymentIntentId: paymentIntent.id
    });

    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { inventory: -item.quantity }
      });
    }

    await Cart.findOneAndUpdate({ user: req.user.id }, { items: [] });

    return res.status(201).json({ order, clientSecret: paymentIntent.client_secret });
  } catch (error) {
    return next(error);
  }
};

export const listOrders = async (_req, res, next) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    return next(error);
  }
};

export const listMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.json(orders);
  } catch (error) {
    return next(error);
  }
};

export const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    if (req.user.role !== 'admin' && order.user._id.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    return res.json(order);
  } catch (error) {
    return next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    return res.json(order);
  } catch (error) {
    return next(error);
  }
};

export const getAnalytics = async (_req, res, next) => {
  try {
    const [summary] = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalSales: { $sum: '$total' },
          ordersCount: { $sum: 1 }
        }
      }
    ]);
    return res.json({ totalSales: summary?.totalSales || 0, ordersCount: summary?.ordersCount || 0 });
  } catch (error) {
    return next(error);
  }
};
