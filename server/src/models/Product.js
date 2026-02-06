import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, index: true },
    inventory: { type: Number, required: true, min: 0 },
    imageUrl: { type: String, default: '' },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
