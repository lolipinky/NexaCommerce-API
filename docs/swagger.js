import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Commerce API",
      version: "1.0.0",
      description: "API for managing users, products, cart, orders, categories, brands, and payments in an e-commerce platform.",
    },
    servers: [
      {
        url: "http://localhost:7000/api/v1",
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "string", example: "64a9f8c2d8f1234567890abc" },
            name: { type: "string", example: "John Doe" },
            email: { type: "string", example: "john@example.com" },
            phone: { type: "string", example: "+2348012345678" },
            isAdmin: { type: "boolean", example: false },
          },
        },
        Product: {
          type: "object",
          properties: {
            id: { type: "string", example: "64a9f8c2d8f1234567890def" },
            name: { type: "string", example: "iPhone 15" },
            description: { type: "string", example: "Latest Apple smartphone" },
            price: { type: "number", example: 750000 },
            stock: { type: "number", example: 10 },
            category: { type: "string", example: "64a9f8c2d8f1234567890cat" },
            brand: { type: "string", example: "64a9f8c2d8f1234567890bra" },
            images: { type: "array", items: { type: "string" } },
          },
        },
        CartItem: {
          type: "object",
          properties: {
            product: { $ref: "#/components/schemas/Product" },
            quantity: { type: "number", example: 2 },
          },
        },
        Cart: {
          type: "object",
          properties: {
            user: { $ref: "#/components/schemas/User" },
            products: {
              type: "array",
              items: { $ref: "#/components/schemas/CartItem" },
            },
          },
        },
        OrderItem: {
          type: "object",
          properties: {
            product: { $ref: "#/components/schemas/Product" },
            quantity: { type: "number", example: 2 },
            price: { type: "number", example: 750000 },
          },
        },
        Order: {
          type: "object",
          properties: {
            id: { type: "string", example: "64a9f8c2d8f1234567890ord" },
            user: { $ref: "#/components/schemas/User" },
            products: {
              type: "array",
              items: { $ref: "#/components/schemas/OrderItem" },
            },
            totalPrice: { type: "number", example: 1500000 },
            status: { type: "string", example: "pending" },
            paymentStatus: { type: "string", example: "pending" },
            shippingAddress: {
              type: "object",
              properties: {
                street: { type: "string", example: "123 Main St" },
                apartment: { type: "string", example: "Apt 101" },
                zip: { type: "string", example: "100001" },
              },
            },
          },
        },
        Category: {
          type: "object",
          properties: {
            id: { type: "string", example: "64a9f8c2d8f1234567890cat" },
            name: { type: "string", example: "Electronics" },
          },
        },
        Brand: {
          type: "object",
          properties: {
            id: { type: "string", example: "64a9f8c2d8f1234567890bra" },
            name: { type: "string", example: "Apple" },
          },
        },
        Payment: {
          type: "object",
          properties: {
            reference: { type: "string", example: "PSK_1234567890" },
            status: { type: "string", example: "success" },
            amount: { type: "number", example: 1500000 },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./routes/**/*.js"], // read all JSDoc comments in your route files
};

const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;


