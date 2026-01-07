import Joi from "joi"

export const addProductSchema = Joi.object({
    productName:Joi.string().required().min(3),
    productDes:Joi.string().required().min(3),
    productPrice:Joi.number().required().min(1),
    category:Joi.string().required().min(3).max(50),
    brand:Joi.string().required().min(3).max(50)
}) 