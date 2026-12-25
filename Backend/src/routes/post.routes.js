import Router from "express";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import {
  createPost,
  deletePost,
  editPost,
  getAllPost,
  getFilterPost,
} from "../controller/post.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { getAllCatogery } from "../controller/categories.controller.js";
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
export { postRouter };
