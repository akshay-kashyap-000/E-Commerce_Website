import  dotenv  from 'dotenv';
dotenv.config({quiet:true})
import express from "express";
import userRoute from './src/routes/user/user.routes.js'
import productRoute from './src/routes/product/product.routes.js'
import cartRoute from './src/routes/shop/cart.routes.js'
import { errorMiddleware } from './src/middlewares/error.middleware.js';
import cors from 'cors'
import { isAuthenticated } from './src/middlewares/auth.middleware.js';


const app = express()

app.use(cors({
    origin:`http://localhost:5173`,
    credentials:true
}))
app.use(express.urlencoded({extended:true}))
app.use(express.json());

app.use('/api/user',userRoute)
app.use('/api/product',productRoute)
app.use('/api/cart',isAuthenticated,cartRoute)


app.use(errorMiddleware)

export default app;