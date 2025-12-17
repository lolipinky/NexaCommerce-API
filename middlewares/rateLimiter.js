import rateLimit from "express-rate-limit";

// Limit login attempts to 5 per 15 minutes per IP
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: "Too many login attempts from this IP, please try again later",
  standardHeaders: true,
  legacyHeaders: false,
});

// Limit payment requests to 10 per 15 minutes per IP
export const paymentLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many payment attempts from this IP, please try again later",
  standardHeaders: true,
  legacyHeaders: false,
});
