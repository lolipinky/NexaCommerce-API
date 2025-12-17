import Order from "../models/order.model.js";
import Cart from "../models/cart.model.js";
import { transporter } from "../config/email.js";

// Create a new order
export const createOrder = async (req, res) => {
  try {
    const userId = req.user.userId;

    //  Get the user's cart
    const cart = await Cart.findOne({ user: userId }).populate("items.Product");
   
    //empty cart check

    if(!cart || cart.items.length === 0){
      return res.status(400).json({message: "Cart is empty"})
    }
    //  Validate shipping info
    const { street, apartment, zip } = req.body;
    if (!street || !zip) {
      return res.status(400).json({ message: "Shipping address incomplete" });
    }

    //  Map cart products to order products safely
    const orderProducts = cart.items.map((item) => {
      if (!item.product) {
        throw new Error("One of the products in the cart no longer exists");
      }
      return {
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price,
      };
    });

    //  Calculate total price
    const totalPrice = orderProducts.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    // 5️Create the order in DB (stock NOT deducted yet)
    const order = await Order.create({
      user: userId,
      products: orderProducts,
      totalPrice,
      shippingAddress: { street, apartment, zip },
      paymentStatus: "pending",
      status: "pending",
    });

     // Send email notification to user
    const userEmail = req.user.email; 
    const mailOptions = {
      from: `"Commerce API" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `Order Received: ${order._id}`,
      html: `
        <h3>Thank you for your order!</h3>
        <p>Order ID: ${order._id}</p>
        <p>Total: ₦${order.totalPrice}</p>
        <p>Status: ${order.status}</p>
        <p>Payment Status: ${order.paymentStatus}</p>
      `,
    };

    transporter.sendMail(mailOptions, (err, info) => {
      if (err) console.log("Email error:", err);
      else console.log("Order email sent:", info.response);
    });

    return res.status(201).json({
      success: true,
      message: "Order created. Proceed to payment.",
      orderId: order._id,
      totalPrice,
    });
  } catch (error) {
    return res.status(500).json({ message: "Could not create order", error: error.message });
  }
};
// Get all orders with filtering, pagination, and sorting (admin only)
export const getOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, paymentStatus, userId, sort = "desc" } = req.query;

    // Build filter object
    const filter = {};
    if (status) filter.status = status;
    if (paymentStatus) filter.paymentStatus = paymentStatus;
    if (userId) filter.user = userId;

    const orders = await Order.find(filter)
      .populate("user", "name email phone")
      .populate("products.product", "name price images")
      .sort({ createdAt: sort === "desc" ? -1 : 1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const totalOrders = await Order.countDocuments(filter);

    res.json({
      success: true,
      page: Number(page),
      totalPages: Math.ceil(totalOrders / limit),
      totalOrders,
      orders,
    });
  } catch (error) {
    res.status(500).json({ message: "Could not fetch orders", error: error.message });
  }
};

// Get single order by ID (user or admin)
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email phone") // Populate user info
      .populate("products.product", "name price images"); // Populate product info

    if (!order) return res.status(404).json({ message: "Order not found" });

    // Only the user who owns the order or admin can access
    if (req.user.userId !== order.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: "Could not fetch order", error: error.message });
  }
};

// Update order status (admin only)
export const updateOrderStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();
    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
