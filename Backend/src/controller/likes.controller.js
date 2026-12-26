import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiResponse } from "../utils/ApiResponse.js";
import { apiError } from "../utils/ApiError.js";
import { Like } from "../models/like.model.js";


const toggleLike=asyncHandeler(async(req,res)=>{
        const {postId}=req.params
        let totalcount

        if(!postId){
            throw new apiError(404,"no post id found")
        }

        const findLike=await Like.findOne({post:postId,likedBy:req.user._id})

        if(findLike){
            await findLike.deleteOne()
            totalcount=await Like.countDocuments({post:postId})
            return res
            .status(200)
            .json(new apiResponse("diskliked sucessfully",200,totalcount))
        }

        const like= await Like.create({
            post:postId,
            likedBy:req.user._id
        })
         totalcount=await Like.countDocuments({post:postId})
        return res
        .status(200)
        .json(new apiResponse("liked sucessfully ",200,totalcount))
})

export {toggleLike}