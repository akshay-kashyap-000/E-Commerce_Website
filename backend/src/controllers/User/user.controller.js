import UserModel from "../../models/user.model.js";
import expressAsyncHandler from "express-async-handler";
import CustomError from "../../utils/CustomError.utils.js";
import ApiResponse from "../../utils/ApiResponse.utils.js";
import { generateToken } from "../../utils/jwt.utils.js";
import { sendOTPMail, verifyEmail } from "../../config/nodeMailer.config.js";
import jwt, { decode } from 'jsonwebtoken';
import SessionModel from "../../models/session.model.js";
import cloudinary from "../../utils/cloudinary.utils.js";


export const register = expressAsyncHandler(async (req, res, next) => {
    const { firstName, lastName, email, password } = req.body;
    if (!firstName || !lastName || !email || !password) {
        return next(new CustomError(400, "All fields are required"))
    }
    const user = await UserModel.findOne({ email })
    if (user) {
        return next(new CustomError(400, "User Already Exists"))
    }

    const newUser = await UserModel.create({
        firstName,
        lastName,
        email,
        password
    })
    const token = generateToken(newUser._id, "10m")
    verifyEmail(token, email) //? sending email

    newUser.token = token;
    console.log(token)
    await newUser.save();

    res.cookie("token", token)
    new ApiResponse(200, "User registered successfully", newUser).send(res)
})

export const verify = expressAsyncHandler(async (req, res, next) => {
    const authHeader = req.headers.authorization
    if (!authHeader || !authHeader.startsWith("Bearer ")) return next(new CustomError(400, "Authorization token is missing or onvalid"))
    const token = authHeader.split(" ")[1] //? [Bearer, fetch]
    let decoded = jwt.verify(token, process.env.JWT_SECRET)

    if (!decoded) return next(new CustomError(400, "The registered candidate token expired"))

    const user = await UserModel.findById(decoded.id)

    if (!user) return next(new CustomError(400, "User not found"))

    user.token = null
    user.isVerified = true;
    await user.save()

    new ApiResponse(200, "Email verified successfully").send(res)
})

export const reVerify = expressAsyncHandler(async (req, res, next) => {
    const { email } = req.body;
    const user = await UserModel.findOne({ email })

    if (!user) return next(new CustomError(400, "User not found"))

    const token = await generateToken(user._id, "10m")
    verifyEmail(token, email)

    user.token = token
    await user.save();

    new ApiResponse(200, "Verification email resend successfully", token).send(res)
})

export const login = expressAsyncHandler(async (req, res, next) => {
    let { email, password } = req.body;

    let existingUser = await UserModel.findOne({ email });
    if (!existingUser) return next(new CustomError(404, "User not Found"));

    let isMatched = await existingUser.comparePassword(password)

    if (!isMatched) return next(new CustomError(400,"Invalid credentials"));

    const accessToken = await generateToken(existingUser._id, "10d");
    const refreshToken = await generateToken(existingUser._id, "30d");

    existingUser.isLoggedIn = true;
    await existingUser.save();

    //! Check for existing session and delete it
    const existingSession = await SessionModel.findOne({ userId: existingUser._id })
    if (existingSession) await SessionModel.deleteOne({ userId: existingUser._id })

    //! Create a new Session
    await SessionModel.create({ userId: existingUser._id })
    // res.cookie("token", token);

    new ApiResponse(200, `Welcome back ${existingUser.firstName}`, { user: existingUser, accessToken, refreshToken }).send(res)
})

export const logout = expressAsyncHandler(async (req, res, next) => {
    const userId = req.id //? from auth middleware

    const user = await SessionModel.findOne({ userId })
    if (!user) return next(new CustomError(404, "User not found"))
    await SessionModel.deleteMany({ userId })
    await UserModel.findByIdAndUpdate(userId, { isLoggedIn: false })

    new ApiResponse(200, "User logged out successfully").send(res)
})

export const forgotPassword = expressAsyncHandler(async (req, res, next) => {
    const { email } = req.body;

    const user = await UserModel.findOne({ email })
    if (!user) return next(new CustomError(400, "User not found"));

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 10000) //? 10 mins
    user.otp = otp;
    user.otpExpiry = otpExpiry
    await user.save();

    await sendOTPMail(otp, email)

    new ApiResponse(200, "OTP sent to  email successfully").send(res);
})

export const verifyOTP = expressAsyncHandler(async (req, res, next) => {
    const { otp } = req.body;
    const email = req.params.email;

    const user = await UserModel.findOne({ email });
    if (!user) return next(new CustomError(400, "User not found"))

    if (!user.otp || !user.otpExpiry) return next(new CustomError(400, "Otp is not generated or already verified"))

    if (user.otpExpiry < new Date()) return next(new CustomError(400, "OTP is expired resend otp"))

    if (otp !== user.otp) return next(new CustomError(400, "Otp is invalid"));

    user.otp = null;
    user.otpExpiry = null;
    await user.save()

    new ApiResponse(200, "Otp verified successfully").send(res)
})

export const changePassword = expressAsyncHandler(async (req, res, next) => {
    const { newPassword, confirmPassword } = req.body;
    const { email } = req.params;
    if (newPassword !== confirmPassword) return next(new CustomError(400, "password not matched with confrimPassword"))
    const user = await UserModel.findOne({ email })
    if (!user) return next(new CustomError(400, "User not found"))
    user.password = newPassword;
    await user.save();

    new ApiResponse(200, "Password changed successfully").send(res)
})

//? admin controller
export const allUser = expressAsyncHandler(async(_, res, next)=>{
    const users = await UserModel.find();
    if(!users) return next(new CustomError(404,"User not found"))
    
    new ApiResponse(200, "Users found",users).send(res)
})

export const getUserById = expressAsyncHandler(async (req,res,next) => {
    const {userId} = req.params;
    const user = await UserModel.findById(userId).select("-password -otp -otpExpiry -token")
    if(!user) return next(new CustomError(404, "User not found"))
    
    new ApiResponse(200,"User found", user).send(res) 
})

export const updateUser = expressAsyncHandler(async (req, res,next) => {
    const userIdToUpdate = req.params.id // the ID of the user we want to update
    const loggedInUser = req.user // from is authenticated middlware
    const {firstName, lastName, address, city, zipCode, phoneNo,role} = req.body;

    if(loggedInUser._id.toString() !== userIdToUpdate && loggedInUser.role !== 'admin') return next(new CustomError(403, "You are not allowed to updated this profile"))

    let user = await UserModel.findById(userIdToUpdate);

    if(!user) return next(new CustomError(404, "User not found"))

    let profilePicUrl = user.profilePic;
    let profilePicPublicId = user.profilePicPublicId;

    // If a new file is uploaded
    if(req.file){
        if(profilePicPublicId){
            // await cloudinary.uploader.destroy(profilePicPublicId) //? deleting the old image
        }

        const uploadResult = await new Promise((resolve, reject)=>{
            const stream = cloudinary.uploader.upload_stream(
                {folder:"profiles"},
                (error, result)=>{
                    if(error) reject(err)
                    else resolve(result)
                }
            )
            stream.end(req.file.buffer)
        })
        profilePicUrl = uploadResult.secure_url;
        profilePicPublicId = uploadResult.public_id;
    }

    // update fields 
    user.firstName = firstName || user.firstName
    user.lastName = lastName || user.lastName
    user.address = address || user.address
    user.city = city || user.city
    user.zipCode = zipCode || user.zipCode
    user.phoneNo = phoneNo || user.phoneNo
    user.role = role;
    user.profilePic = profilePicUrl
    user.profilePicPublicId = profilePicPublicId

    const updatedUser = await user.save();

    new ApiResponse(200, "Profile Updated Successfully", {user:updatedUser}).send(res)
})