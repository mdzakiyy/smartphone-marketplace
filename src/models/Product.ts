import mongoose, { Schema, models } from "mongoose";

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    specs: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, default: "/placeholder-phone.png" },
    stock: { type: Number, default: 0 },
    brand: { type: String, required: true },
    category: { type: String, default: "smartphone" },
  },
  { timestamps: true }
);

const Product = models.Product || mongoose.model("Product", ProductSchema);
export default Product;
