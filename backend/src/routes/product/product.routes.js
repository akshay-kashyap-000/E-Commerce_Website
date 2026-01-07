import { Router } from "express";
import { isAdmin, isAuthenticated } from './../../middlewares/auth.middleware.js';
import { addProduct, deleteProduct, getAllProducts, updateProduct } from "../../controllers/product/product.controller.js";
import { validate } from './../../middlewares/validate.middleware.js';
import { addProductSchema } from "../../validators/product.validator.js";
import { multipleUpload } from './../../middlewares/multer.middleware.js';

const router = Router()

// auth first to avoid unnecessary uploads, then parse multipart fields/files, then validate
router.post("/add", isAuthenticated, isAdmin, validate(addProductSchema), multipleUpload, addProduct)
router.get("/getallproducts", getAllProducts)
router.delete("/delete/:productId", isAuthenticated, isAdmin, deleteProduct)
router.put("/update/:productId", isAuthenticated, isAdmin, validate(addProductSchema), multipleUpload, updateProduct)



export default router;