import Router from "express"
import {verifyJwt} from "../middlewares/auth.middleware.js"
import { createComment } from "../controller/comments.controller.js"
const commentRouter=Router()

commentRouter.route("/create-comment/:postId").post(verifyJwt,createComment)

export {commentRouter}