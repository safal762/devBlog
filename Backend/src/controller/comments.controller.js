import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiResponse } from "../utils/ApiResponse.js";
import { apiError } from "../utils/ApiError.js";
import { Comment } from "../models/comments.model.js";

const createComment=asyncHandeler(async(req,res)=>{
    const {postId}=req.params
    const {content}=req.body

    if(!postId){
        throw new apiError(404,"no post found")
    }

    if(!content){
        throw new apiError(400,"content is required")
    }
    console.log(content)

    const comment = await Comment.create({
        post:postId,
        author:req.user._id,
        comment:content,
    })

    if(!comment){
        throw new apiError(404,"comment not found")
    }

    return res
    .status(200)
    .json(new apiResponse("comment created sucessfully",200,comment))
})

export {createComment}