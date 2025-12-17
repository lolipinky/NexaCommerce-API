import { body, param } from "express-validator";

// Create a new order
export const createOrderValidation = [
  body("street").notEmpty().withMessage("Street is required"),
  body("zip").notEmpty().withMessage("ZIP code is required"),
  body("apartment").optional(),
];

// Get order by ID
export const getOrderValidation = [
  param("id")
    .notEmpty()
    .withMessage("Order ID is required")
    .isMongoId()
    .withMessage("Invalid Order ID"),
];

// Update order status (admin only)
export const updateOrderValidation = [
  param("id")
    .notEmpty()
    .withMessage("Order ID is required")
    .isMongoId()
    .withMessage("Invalid Order ID"),
  body("status").optional().isString().withMessage("Status must be a string"),
  body("paymentStatus")
    .optional()
    .isString()
    .withMessage("Payment status must be a string"),
];
