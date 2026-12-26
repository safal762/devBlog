import Router from "express"
import { toggleLike } from "../controller/likes.controller.js"
import {verifyJwt} from "../middlewares/auth.middleware.js"
const likeRouter=Router()

likeRouter.route("/liked/:postId").post(verifyJwt,toggleLike)

export {likeRouter}