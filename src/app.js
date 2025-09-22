import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser"
const app = express();

// middleware or configuretion settings for this app.cors()
app.use(cors({
    origin: process.env.URL_ORIGIN,
    credentials: true
}))

// this is the all configurations of middleware
app.use(express.json({limit: "16kb"}));
app.use(express.urlencoded({extended: true, limit: "16kb"}));
app.use(express.static("public"));
app.use(express.cookieParser())


export { app }