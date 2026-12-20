import {Router} from "express"
import { checkOtp } from "../controller/otp.controller.js"


const otpRouter=Router()
otpRouter.route("/verify-otp").post(checkOtp)
export {otpRouter}