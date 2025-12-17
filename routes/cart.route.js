import { Router } from "express";

import{ addToCart, getCart, removeFromCart, clearCart } from '../controllers/cart.controller.js'

import { protect }from "../middlewares/auth.middleware.js";
import { addToCartValidation, removeFromCartValidation} from "../validators/cart.validator.js";
import { validate } from "../middlewares/validate.js";
const cartRouter = Router();

/**
 * @swagger
 * /cart:
 *   post:
 *     summary: Add a product to cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: string
 *               quantity:
 *                 type: number
 *     responses:
 *       200:
 *         description: Product added to cart
 */
cartRouter.post("/", protect, addToCartValidation, validate, addToCart);

/**
 * @swagger
 * /cart:
 *   get:
 *     summary: Get current user's cart
 *     tags: [Cart]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User's cart
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Cart"
 */
cartRouter.get("/", protect, getCart);
cartRouter.delete("/:productId", protect, removeFromCartValidation, validate,  removeFromCart);
cartRouter.delete("/",protect, clearCart);

export default cartRouter;