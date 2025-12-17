import { Router } from "express";
import { 
  createOrder, 
  getOrders, 
  getOrderById, 
  updateOrderStatus 
} from "../controllers/order.controller.js";
import { protect, adminOnly } from "../middlewares/auth.middleware.js";
import { createOrderValidation, getOrderValidation, updateOrderValidation } from "../validators/order.validator.js";
import { validate } from "../middlewares/validate.js";

const orderRouter = Router();

// USER routes


/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Create an order from cart
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               street:
 *                 type: string
 *               apartment:
 *                 type: string
 *               zip:
 *                 type: string
 *     responses:
 *       201:
 *         description: Order created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Order"
 */
orderRouter.post("/", protect, createOrderValidation,validate, createOrder);       // Place a new order

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Get an order by ID
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Order"
 */
orderRouter.get("/:id", protect, getOrderValidation, validate, getOrderById);    // Get single order (user owns it or admin)

// ADMIN routes
orderRouter.get("/", protect, adminOnly, getOrders);           // List all orders

/**
 * @swagger
 * /orders/{id}:
 *   put:
 *     summary: Update order status (admin only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *               paymentStatus:
 *                 type: string
 *     responses:
 *       200:
 *         description: Order updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Order"
 */
orderRouter.put("/:id/status", protect, adminOnly, updateOrderValidation, validate, updateOrderStatus); // Update order status

export default orderRouter;
