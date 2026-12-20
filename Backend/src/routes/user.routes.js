import {Router} from "express"
import { login, registerUser, resendOtp } from "../controller/user.controller.js"
import {upload} from "../middlewares/multer.middleware.js"

const userRouter=Router()

userRouter.route("/register").post(upload.single("avatar"),registerUser)
userRouter.route("/login").post(login)
userRouter.route("/resend-otp").post(resendOtp)
export {userRouter}