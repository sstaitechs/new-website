import express from "express";
import { singin, singup, users } from "../../controllers/authControllers.js";

// import { authChecker } from "../../middlewire/authMiddlewire.js";
// // import { authChecker } from "../../middlewire/authMiddlewire.js";

const authRouter = express.Router();

authRouter.post("/register", singup);
authRouter.post("/login" ,singin);
// authRouter.post("/users",authChecker, users)


export default authRouter;
