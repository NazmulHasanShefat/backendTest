import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv"
dotenv.config({
   path: "../../env"    
})
const dbConnect = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.DB_URL}/${process.env.DB_NAME}`);
        console.log(`mongodb connected successfull db_host: ${connectionInstance.connection.host}`);      
    } catch (error) {
        console.log("faild to connect db db_conntion.js")
    }
}
export default dbConnect;