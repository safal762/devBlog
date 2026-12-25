import Router from "express";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import {
  createPost,
  deletePost,
  editPost,
  getAllPost,
} from "../controller/post.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
const postRouter = Router();

postRouter
  .route("/create-post")
  .post(verifyJwt, upload.single("coverImage"), createPost);
postRouter
  .route("/edit-post/:postId")
  .patch(verifyJwt, upload.single("coverImage"), editPost);
postRouter.route("/delete-post/:postId").delete(verifyJwt, deletePost);
postRouter.route("/get-all-posts").get(verifyJwt,getAllPost)
export { postRouter };
