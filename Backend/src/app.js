import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from 'morgan';
import routes from './routes/index.js';
import prisma from "./db/prisma.js";

const app=express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// app.get('/health', (_, res) => res.json({ status: 'ok'}));
app.use(routes);
// console.log("Backend is running...",prisma.user);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend PORT- ${PORT}`));
