import { Router } from "express";
import { allUser, changePassword, forgotPassword, getUserById, login, logout, register, reVerify, updateUser, verify, verifyOTP } from "../../controllers/User/user.controller.js";
import { forgotPasswordSchema, loginSchema, otpSchema, regsiterSchema, resetPasswordSchema } from "../../validators/user.validator.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { isAdmin, isAuthenticated } from "../../middlewares/auth.middleware.js";
import { singleUpload } from "../../middlewares/multer.middleware.js";

const router = Router();

router.post("/register",validate(regsiterSchema),register)
router.post("/verify",verify)
router.post("/reverify",reVerify)
router.post("/login", validate(loginSchema),login)
router.post("/logout", isAuthenticated,logout)
router.post("/forgot-password", validate(forgotPasswordSchema),forgotPassword)
router.post("/verify-otp/:email", validate(otpSchema),verifyOTP)
router.post("/change-password/:email",validate(resetPasswordSchema),changePassword)

//? only for admin
router.get("/all-user", isAuthenticated,isAdmin,allUser)
export default router;

//? user
router.get("/get-user/:userId",getUserById)
router.put("/update/:id", isAuthenticated, singleUpload,updateUser)