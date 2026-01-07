import mongoose from "mongoose";
import bcrypt from 'bcryptjs'
const userSchema = mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: true,
    },
    profilePic: {
        type: String,
        default: ""
    },//? cloudinary image url
    profilePicPublicId: { //? cloudinary public_id for deletion
        type: String,
        default: "",
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    token: {
        type: String,
        default: null
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    isLoggedIn: {
        type: Boolean,
        default: false
    },
    otp: {
        type: String,
        default: null,
    },
    otpExpiry: {
        type: Date,
        default: null
    },
    address: {
        type: String,
    },
    city: {
        type: String
    },
    zipCode: {
        type: String,
    },
    phoneNo: {
        type: String
    }
}, { timestamps: true })

userSchema.pre("save", async function () {
    if (!this.isModified("password"))  return;
    let salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt)
})

userSchema.methods.comparePassword = async function (enteredPassword){
    return await bcrypt.compare(enteredPassword,this.password)
};

const UserModel = mongoose.model("User", userSchema)

export default UserModel; 