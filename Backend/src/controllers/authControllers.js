import { signinService, signupService, } from "../services/authServices.js";

export const singup = async (req, res) => {
  try {
    // console.log(req)
    const result = await signupService(req);
    return res.status(result.status).json(result);
  } catch (error) {
    console.log(error);
    return res.status(500).json(error);
  }
};

export const singin = async (req, res) => {
  try {
    const result = await signinService(req);
    return res.status(result.status).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

export const users = async (req, res) => {
  console.log("===req in controller===",req);
  try {
    const result = await userServices(req);
    return res.status(result.status).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};
