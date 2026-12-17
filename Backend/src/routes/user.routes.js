import {Router} from "express"
import { login, registerUser } from "../controller/user.controller.js"
import {upload} from "../middlewares/multer.middleware.js"

const userRouter=Router()

userRouter.route("/register").post(upload.single("avatar"),registerUser)
userRouter.route("/login").post(login)

export {userRouter}