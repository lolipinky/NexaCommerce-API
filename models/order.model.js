import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "user", 
      required: true 
    },
    products: [
      {
        product: { 
          type: mongoose.Schema.Types.ObjectId, 
          ref: "Product",
          required: true
        },
        quantity: { 
          type: Number, 
          default: 1 
        },
      },
    ],
    totalPrice: { 
      type: Number, 
      required: true 
    },
    shippingAddress: {
      street: { type: String, required: true },
      apartment: { type: String },
      zip: { type: String, required: true },
    },
    status: {
      type: String,
      enum: ["pending", "paid", "shipped", "delivered"],
      default: "pending",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    }
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);
export default Order;
