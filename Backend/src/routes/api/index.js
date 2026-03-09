import express from "express";
import authRouter from "./authApi.js";


const routers = express.Router();

routers.use("/users", authRouter);

export default routers;
