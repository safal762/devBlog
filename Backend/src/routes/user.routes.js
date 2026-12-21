import { Router } from "express";
import {
  changePassword,
  getCurrentUser,
  login,
  logout,
  registerUser,
  resendOtp,
  tokens,
  updateUserData,
} from "../controller/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJwt } from "../middlewares/auth.middleware.js";

const userRouter = Router();

userRouter.route("/register").post(upload.single("avatar"), registerUser);
userRouter.route("/login").post(login);
userRouter.route("/resend-otp").post(resendOtp);

userRouter.route("/logout").post(verifyJwt, logout);
userRouter.route("/get-current-user").get(verifyJwt, getCurrentUser);
userRouter.route("/change-password").patch(verifyJwt, changePassword);
userRouter.route("/update-user-data").patch(verifyJwt, updateUserData);
userRouter.route("/refresh-tokens").post(verifyJwt, tokens);

export { userRouter };
