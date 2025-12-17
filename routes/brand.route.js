import { Router} from "express"
import { createBrand, getBrands } from "../controllers/brand.controller.js"

const brandRouter = Router();

/**
 * @swagger
 * /brand:
 *   post:
 *     summary: Create a new brand
 *     tags: [Brands]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Brand"
 *     responses:
 *       201:
 *         description: Brand created
 */
brandRouter.post('/', createBrand)

/**
 * @swagger
 * /brand:
 *   get:
 *     summary: Get all brands
 *     tags: [Brands]
 *     responses:
 *       200:
 *         description: List of brands
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Brand"
 */
brandRouter.get('/', getBrands)

export default brandRouter
