import mongoose from "mongoose"
import express from "express"
import dotenv from "dotenv"
import dbConnect from "./db/db_connection.js"
dotenv.config({
    path: "./env"
})
const app = express()

app.get("/", (req, res) => {
    res.send(`server is running`)
})

dbConnect()
.then(()=>{
    app.listen(process.env.PORT || 5000, ()=>{
        console.log(`server is running on port: http://localhost:${process.env.PORT}`);
    })
})
.catch((error)=>{
    console.log("mongodb connection error index.js:",error)
})