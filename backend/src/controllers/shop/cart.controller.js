
import expressAsyncHandler  from 'express-async-handler';
import CartModel from '../../models/cart.model.js';
import CustomError from '../../utils/CustomError.utils.js';
import ApiResponse from '../../utils/ApiResponse.utils.js';
import ProductModel from '../../models/product.model.js';

export const getCart = expressAsyncHandler(async (req,res,next) => {
    const userId = req.id;

    const cart = await CartModel.findOne({userId}).populate("items.productId")
    if(!cart) return next(new CustomError(404, "No products available"),{cart:[]})
    
    new ApiResponse(200, "Carts fetched", cart ).send(res)
})

export const addToCart = expressAsyncHandler(async (req,res,next) => {
    const {productId} = req.body;
    const userId = req.id;

    const product = await ProductModel.findById(productId)

    if(!product) next(new CustomError(404, "Product not found"))

    // find the user cart (if exists)
    let cart = await CartModel.findOne({userId})
    
    // if cart doesnot exist create a new one
    if(!cart){
        cart = new CartModel({
            userId,
            items:[{productId, quantity:1, price:product.productPrice}],
            totalPrice:product.productPrice
        })
    } else{
        // find if product is already in the cart
        const itemIndex = cart.items.findIndex(
            (item)=> item.productId.toString() === productId
        )
        if(itemIndex > -1){
            // if product exists => just increase quantity
            cart.items[itemIndex].quantity += 1
        } else{
            // if new product => push to cart
            cart.items.push({
                productId,
                quantity:1,
                price:product.productPrice,
            })
        }

        //  recalculate total price

        cart.totalPrice = cart.items.reduce(
            (acc,item) => acc + item.price * item.quantity
            ,0)
    }

    // save updated cart
    await cart.save()

    // Populate product details defore sending response
    const populatedCart = await CartModel.findById(cart._id).populate("items.productId")

    new ApiResponse(200, "Product added to cart successfully",{cart:populatedCart}).send(res)
})

export const updateQuantity = expressAsyncHandler(async (req,res,next) => {
    const userId = req.id;
    const {productId,type} = req.body;

    let cart = await CartModel.findOne({userId})
    if(!cart) return next(new CustomError(404, "Cart not found"))

    const item = cart.items.find(item => item.productId.toString() === productId)
    if(!item) return next(new CustomError(404, "Item not found"))
    if(type === "increase") item.quantity += 1
    if(type === "decrease" && item.quantity > 1) item.quantity -= 1

    cart.totalPrice = cart.items.reduce((acc,item)=> acc + item.price * item.quantity, 0)

    await cart.save()

    cart = await cart.populate("items.productId")

    new ApiResponse(200, "Cart updated", cart).send(res)
})

export const removeFromCart = expressAsyncHandler(async (req,res,next) => {
    const userId = req.id;
    const {productId} = req.body;

    let cart = await CartModel.findOne({productId})
    if(!cart) return next(new CustomError(404,"cart not found"))
    
    cart.items = cart.items.filter(item => item.productId.toString() !== productId)
    cart.totalPrice = cart.items.reduce((acc,item) => acc + item.price * item.quantity, 0)

    await cart.save()

    new ApiResponse(200, "Removed from cart").send(res)
})