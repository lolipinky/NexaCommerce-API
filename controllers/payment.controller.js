import Order from "../models/order.model.js";
import product from "../models/product.model.js";
import Cart from "../models/cart.model.js";
import axios from "axios";
import { PAYSTACK_SECRET_KEY } from "../config/env.js";

// Initialize payment
export const initializePayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    // Find order
    const order = await Order.findById(orderId).populate("user", "email name");
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Check if already paid
    if (order.paymentStatus === "paid") {
      return res.status(400).json({ message: "Order is already paid" });
    }

    // Initialize Paystack transaction
    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email: order.user.email,
        amount: order.totalPrice * 100, // Paystack expects kobo
        currency: "NGN",
        metadata: {
          orderId: order._id.toString(),
          userId: order.user._id.toString(),
        },
        callback_url: `http://localhost:7000/api/v1/payments/verify/${order._id}`
      },
      {
        headers: {
          Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return res.status(200).json({ success: true, data: response.data });
  } catch (error) {
    return res.status(500).json({ message: "Payment initialization failed", error: error.message });
  }
};

// Verify payment
export const verifyPayment = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { reference } = req.query;

    if (!reference) return res.status(400).json({ message: "No payment reference provided" });

    const order = await Order.findById(orderId)
      .populate("products.product")
      .populate("user");
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Verify with Paystack
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: { Authorization: `Bearer ${PAYSTACK_SECRET_KEY}` },
      }
    );

    const { status, amount } = response.data.data;

    if (status === "success" && amount === order.totalPrice * 100) {
      // Deduct stock
      for (let item of order.products) {
        const prod = await product.findById(item.product._id); // use a different variable
        if (!prod) continue;

        if (item.quantity > prod.stock) {
          return res.status(400).json({
            message: `Not enough stock for product ${prod.name}. Available: ${prod.stock}`,
          });
        }

        prod.stock -= item.quantity;
        await prod.save();
      }

      // Update order payment status
      order.paymentStatus = "paid";
      order.status = "confirmed";
      await order.save();

      // Clear user's cart
      const cart = await Cart.findOne({ user: order.user._id });
      if (cart) {
        cart.items = [];
        await cart.save();
      }

      // Send payment confirmation email
      const mailOptions = {
        from: `"Commerce API" <${process.env.EMAIL_USER}>`,
        to: order.user.email,
        subject: `Payment Successful: ${order._id}`,
        html: `
          <h3>Payment Successful!</h3>
          <p>Order ID: ${order._id}</p>
          <p>Total Paid: ₦${order.totalPrice}</p>
          <p>Status: ${order.status}</p>
          <p>Payment Status: ${order.paymentStatus}</p>
        `,
      };

      transporter.sendMail(mailOptions, (err, info) => {
        if (err) console.log("Payment email error:", err);
        else console.log("Payment email sent:", info.response);
      });

      return res.status(200).json({
        success: true,
        message: "Payment verified and order confirmed",
        order,
      });
    }

    return res.status(400).json({ message: "Payment not successful" });
  } catch (error) {
    return res.status(500).json({ message: "Payment verification failed", error: error.message });
  }
};
