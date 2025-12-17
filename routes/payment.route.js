import { Router } from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { initializePayment, verifyPayment } from "../controllers/payment.controller.js";
import { paymentLimiter } from "../middlewares/rateLimiter.js";
const paymentRouter = Router();

// Initialize a payment
paymentRouter.post("/initialize", protect, initializePayment);

// Verify payment

/**
 * @swagger
 * /payment/verify/{orderId}:
 *   get:
 *     summary: Verify payment for an order
 *     tags: [Payment]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: orderId
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: reference
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Payment verified and order confirmed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Order"
 */
paymentRouter.get("/verify/:orderId", protect, paymentLimiter, verifyPayment);

export default paymentRouter;
