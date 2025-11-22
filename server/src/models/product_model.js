import mongoose, { Schema } from 'mongoose';

const reviewSchema = new mongoose.Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  rating: {
    type: String,
    required: true,
    default: "5"
  },
  msg: {
    type: String,
    required: true
  }
});

const productSchema = new mongoose.Schema({
  productname: {
    type: String,
    required: true
  },
  category: {
    type: String
  },
  subcategory: {
    type: String
  },
  productType: {
    type: String
  },
  modelnumber: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String
  },
  productimage: {
    type: String // Store image URL or file path
  },
  shop: {
    type: Schema.Types.ObjectId,
    ref: "Shop",
  },
  review: {
    type: [reviewSchema],
    default: []
  }
});

const Product = mongoose.model('Product', productSchema);

export default Product;
