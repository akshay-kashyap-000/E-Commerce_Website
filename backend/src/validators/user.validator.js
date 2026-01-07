import Joi from "joi";

export const regsiterSchema = Joi.object({
    firstName: Joi.string().min(3).max(50).required(),
    lastName: Joi.string().min(3).max(50).required(),
    email: Joi.string().min(5).max(50).required(),
    password: Joi.string().min(3).max(50).required(),
})

export const loginSchema = Joi.object({
    email: Joi.string().min(5).max(50).required(),
    password: Joi.string().min(3).max(50).required(),
})

export const forgotPasswordSchema = Joi.object({
    email: Joi.string().min(5).max(50).required(),

})
export const otpSchema = Joi.object({
    otp: Joi.string().min(6).max(6).required(),
})



export const resetPasswordSchema = Joi.object({
    newPassword:Joi.string().min(3).max(50).required(), 
    confirmPassword:Joi.string().min(3).max(50).required(),
})