
import { comparePassword, generatedHashPassword } from "../utility/hashPassword.js";
import jwt from "jsonwebtoken";
import prisma from "../db/prisma.js";



// dotenv.config();

const secret = "sjjsjsjsjsj" || " ";

export const signupService = async (data) => {
  // console.log("testing", data)
  let payload = data?.body;
  let { name, email, password } = payload;
  // console.log(payload);
  try {
    if (!name || !email || !password) {
      return {
        success: false,
        status: 400,
        message: "All fields are required. !!!",
      };
    }

    if (password.length < 6) {
      return {
        success: false,
        status: 400,
        message: "Password must be at least 6 characters long. !!!",
      };
    }

    let existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return {
        success: false,
        status: 409,
        message: "This email already exists. Please try another email. !!!",
      };
    }

    let hashPassword = await generatedHashPassword(password, 10);
    payload.password = hashPassword;

    const result = await prisma.user.create({
      data: {
        name,
        email,
        password: hashPassword,
      },
    });
    console.log("===result===", result);
    const { password: _, ...userData } = result;

    return {
      success: true,
      status: 201,
      message: "User registered successfully. !!!",
      data: userData,
    };
  } catch (error) {
    console.log("===error===", error);
    return {
      success: false,
      status: 500,
      message: error.message,
    };
  }
};

export const signinService = async (data) => {
  const { email, password } = data?.body;

  try {
    if (!email || !password) {
      return {
        success: false,
        status: 400,
        message: "Email and password are required",
      };
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return {
        success: false,
        status: 404,
        message: "User not found",
      };
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return {
        success: false,
        status: 401,
        message: "Invalid credentials",
      };
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        type: "user",
      },
      secret,
      { expiresIn: "24h" }
    );

    return {
      success: true,
      status: 200,
      message: "Login successful",
      token,
    };
  } catch (error) {
    console.log("Signin Error:", error);
    return {
      success: false,
      status: 500,
      message: error.message,
    };
  }
};


