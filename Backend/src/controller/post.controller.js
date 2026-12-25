import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiResponse } from "../utils/ApiResponse.js";
import { apiError } from "../utils/ApiError.js";
import { Post } from "../models/posts.model.js";
import { Category } from "../models/categories.model.js";
import mongoose from "mongoose";

const createPost = asyncHandeler(async (req, res) => {
  const { name, title, slug, content, status } = req.body;

  if (!title || !slug || !content || !name) {
    throw new apiError(400, "all feilds are required");
  }

  const coverImage = req.file?.filename;

  if (!coverImage) {
    throw new apiError(400, "cover image is required");
  }

  const catogeryName = await Category.findOne({ name });

  if (!catogeryName) {
    throw new apiError(404, "no catogery found");
  }

  const post = await Post.create({
    author: req.user._id,
    category: catogeryName._id,
    title,
    slug,
    content,
    coverImage,
    status,
  });

  if (!post) {
    throw new apiError(404, "post not created");
  }

  return res
    .status(200)
    .json(new apiResponse("post created sucessfully", 200, post));
});

const editPost = asyncHandeler(async (req, res) => {
  const { title, content } = req.body;
  const { postId } = req.params;
  const coverImage = req.file?.filename;

  if (!title || !content) {
    throw new apiError(400, "title and content both required");
  }

  if (!mongoose.Types.ObjectId.isValid(postId)) {
    throw new apiError(401, "id is not valid");
  }

  const post = await Post.findById(postId);

  if (!post) {
    throw new apiError(404, "post not found");
  }

  if (post.author.toString() !== req.user._id.toString()) {
    throw new apiError(401, "your are not the owner");
  }

  post.title = title;
  post.content = content;
  if (coverImage) {
    post.coverImage = coverImage;
  }
  await post.save();

  return res
    .status(200)
    .json(new apiResponse("post edited sucessfully", 200, post));
});

const deletePost = asyncHandeler(async (req, res) => {
  const { postId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(postId)) {
    throw new apiError(401, "id is not verified");
  }

  const post = await Post.findById(postId);

  if (!post) {
    throw new apiError(400, "post not found");
  }

  if (post.author.toString() !== req.user._id.toString()) {
    throw new apiError(400, "you are not the valid user");
  }

  await post.deleteOne();

  return res
    .status(200)
    .json(new apiResponse("post deleted sucessfully", 200, {}));
});

const getAllPost = asyncHandeler(async (req, res) => {
  const posts = await Post.find({
    status: true,
  });
  if (!posts) {
    throw new apiError(404, "posts not found");
  }

  return res
    .status(200)
    .json(new apiResponse("fetched posts sucessfully", 200, posts));
});

const getFilterPost = asyncHandeler(async (req, res) => {
  const { catogery } = req.params;

  const posts = await Post.find({ category: catogery });
  if (posts.length === 0) {
    throw new apiError(404, "posts not found");
  }

  return res
    .status(200)
    .json(new apiResponse("fetched the fitler data", 200, posts));
});

export { createPost, editPost, deletePost, getAllPost, getFilterPost };
