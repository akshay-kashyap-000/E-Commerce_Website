import express from "express";
import { isAuthenticated } from './../../middlewares/auth.middleware.js';
import { addToCart, getCart, removeFromCart, updateQuantity } from "../../controllers/shop/cart.controller.js";


const router = express.Router()

router.get("/getCart", getCart)
router.post("/add", addToCart)
router.put("/update", updateQuantity)
router.delete("/remove", removeFromCart)


export default router;