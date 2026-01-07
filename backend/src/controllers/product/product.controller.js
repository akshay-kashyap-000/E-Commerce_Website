
import expressAsyncHandler from 'express-async-handler';
import getDataUri from '../../utils/dataUri.util.js';
import cloudinary from './../../utils/cloudinary.utils.js';
import ProductModel from '../../models/product.model.js';
import ApiResponse from './../../utils/ApiResponse.utils.js';
import CustomError from './../../utils/CustomError.utils.js';

export const addProduct = expressAsyncHandler(async (req, res, next) => {
    console.log(req.body)
    const { productName, productDes, productPrice, category, brand } = req.body;
    const userId = req.id;

    // handle multiple image uploads
    let productImg = [];
    if (req.files && req.files.length > 0) {
        for (let file of req.files) {
            const fileUri = getDataUri(file)
            const result = await cloudinary.uploader.upload(fileUri, {
                folder: "mern_products" // cloudinary folder name
            });

            productImg.push({
                url: result.secure_url,
                public_id: result.public_id
            })
        }
    }

    // creating product in db
    const newProduct = await ProductModel.create({
        userId,
        productName,
        productDes,
        productPrice,
        category,
        brand,
        productImg, //? array of object [{url, public_id},{url, public_id},{url, public_id}]
    })

    new ApiResponse(200, "Product added successfully", { product: newProduct }).send(res)

})

export const getAllProducts = expressAsyncHandler(async (req, res, next) => {
    const products = await ProductModel.find();

    if (!products) return next(new CustomError(404, "No products available", []))

    new ApiResponse(200, "Products fetched successfully", {products:products}).send(res)
})

export const deleteProduct = expressAsyncHandler(async (req, res, next) => {
    const { productId } = req.params;

    const product = await ProductModel.findById(productId);
    if (!product) next(new CustomError(404, "Product not found"));
    // ? deleting images from cloudinary
    if (product.productImg && product.productImg.length > 0) {
        for (let img of product.productImg) {
            const result = await cloudinary.uploader.destroy(img.public_id);
        }
    }

    // ? delete product from mongodb
    await ProductModel.findByIdAndDelete(productId);

    new ApiResponse(200, "Product deleted successfully").send(res)
})

export const updateProduct = expressAsyncHandler(async (req, res, next) => {
    const { productId } = req.params;
    const { productName, productDes, productPrice, category, brand, existingImages } = req.body;

    const product = await ProductModel.findById(productId);
    if (!product) next(new CustomError(404, "Product not found"))

    let updatedImages = []

    //? keep selected old images
    if (existingImages) {
        const keepIds = JSON.parse(existingImages);
        updatedImages = product.productImg.filter((img) =>
            keepIds.includes(img.public_id)
        );

        //? delete only removed images
        const removedImages = product.productImg.filter(
            (img) => !keepIds.includes(img.public_id)
        );
        for (let img of removedImages) {
            await cloudinary.uploader.destroy(img.public_id)
        }
    } else {
        updatedImages = product.productImg //? keep all if nothing sent
    }

    //? uplaod new images if any
    if(req.files && req.files.length > 0){
        for(let file of req.files){
            const fileUri = getDataUri(file);
            const result = await cloudinary.uploader.upload(fileUri,{folder:"mern_products"})
            updatedImages.push({
                url:result.secure_url,
                public_id:result.public_id
            })
        }
    }

    //? update product
    product.productName = productName || product.productName
    product.productDes = productDes || product.productDes
    product.productPrice = productPrice || product.productPrice
    product.category = category || product.category
    product.brand = brand || product.brand
    product.productImg = updatedImages

    await product.save();

    new ApiResponse(200, "Product updated successfully",product).send(res)
})