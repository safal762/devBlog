import Router from "express";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import {
  createPost,
  deletePost,
  editPost,
  getAllPost,
  getCurrentPost,
  getFilterPost,
  getLatestPosts,
  getUserPost,
  readmore,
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
postRouter.route("/catogery-post/:catogery").get(getFilterPost)
postRouter.route("/readmore/:postId").get(readmore)
postRouter.route("/latest-post").get(getLatestPosts)
postRouter.route("/user-post").get(verifyJwt,getUserPost)
postRouter.route("/current-post/:postId").get(verifyJwt,getCurrentPost)
export { postRouter };
