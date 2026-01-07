import expressAsyncHandler from "express-async-handler";
import CustomError from "../utils/CustomError.utils.js";
import jwt from 'jsonwebtoken';
import UserModel from "../models/user.model.js";


export const isAuthenticated = expressAsyncHandler(async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) return next(new CustomError(400, "Authorization token is missing or invalid"))

    const token = authHeader.split(" ")[1];
    let decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (Error.name === "TokenExpiredError") return next(new CustomError(400, "The registration has expired"))
    // console.log()
    const user = await UserModel.findById(decoded.id)

    if (!user) return next(new CustomError(400, "User not found"))

    req.user = user
    req.id = user._id
    next();
})

export const isAdmin = expressAsyncHandler(async (req, res,next) => {
    if (req.user && req.user.role === "admin") {
        next()
    } else {
        next(new CustomError(403, "Access denied : admins only"))
    }

})