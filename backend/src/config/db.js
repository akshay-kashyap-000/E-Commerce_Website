import mongoose from "mongoose";

async function connectDb(){
    await mongoose.connect(`${process.env.MONGODB_URI}/Ekart_yt`)
    console.log("connected to db")
}

export default connectDb;