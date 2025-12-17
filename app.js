import express from 'express'
import dotenv from 'dotenv'
dotenv.config();
import { PORT} from './config/env.js'
import { connectDb } from './database/mongodb.js';
import userRouter from './routes/user.route.js';
import cookieParser from 'cookie-parser';
import cors from 'cors'
import productRouter from './routes/product.route.js';
import categoryRouter from './routes/category.route.js';
import brandRouter from './routes/brand.route.js';
import swaggerUi from "swagger-ui-express";
import swaggerSpec from './docs/swagger.js';
import cartRouter from './routes/cart.route.js';
import orderRouter from './routes/order.route.js';
import { errorHandler } from './middlewares/error.middleware.js';
import paymentRouter from './routes/payment.route.js';


const app = express();
app.use(express.json())

app.use(cookieParser())

app.use(cors({
    origin: "http://localhost:7000",
    credentials: false,
    methods: ['GET', "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use(express.urlencoded({extended: true}))

app.use("/api/v1/user", userRouter)
app.use("/api/v1/products", productRouter)
app.use("/api/v1/category", categoryRouter)
app.use("/api/v1/brand", brandRouter)
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/v1/cart", cartRouter)
app.use("/api/v1/order", orderRouter)
app.use("/api/v1/payments", paymentRouter)

app.use(errorHandler)


app.listen(PORT, ()=>{
    console.log("Loaded PORT:", PORT);
    connectDb()
    console.log("server is running")
    
})