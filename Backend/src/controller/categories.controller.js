import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiResponse } from "../utils/ApiResponse.js";
import { apiError } from "../utils/ApiError.js";
import { Category } from "../models/categories.model.js";
import mongoose from "mongoose";


const addCatogery=asyncHandeler(async(req,res)=>{
    const {name,slug,description}=req.body

    if(!name || !slug){
        throw new apiError(400,"name and slug both are required")
    }

    const catogery= await Category.create({
        name,
        owner:req.user._id,
        slug,
        description
    })

    if(!catogery){
        throw new apiError(404,"catogery not found")
    }

    return res
    .status(200)
    .json(new apiResponse("catogery created sucessfully",200,catogery))
})

const deleteCatogery=asyncHandeler(async(req,res)=>{
    const {catId}=req.params

    if(!mongoose.Types.ObjectId.isValid(catId)){
        throw new apiError(401,"id id not valid")
    }

    const catogery=await Category.findById(catId)

    if(!catogery){
        throw new apiError(404,"catogery not found")
    }

    if(catogery.owner.toString() !== req.user._id.toString()){
        throw new apiError(401,"you are not the owner")
    }

    await catogery.deleteOne()

    return res
    .status(200)
    .json(new apiResponse("category deleted sucessfully",200,{}))

})


const getAllCatogery=asyncHandeler(async(req,res)=>{
    const catogery= await Category.find().sort({createdAt:1})

    if(!catogery){
        throw new apiError(404,"no catogery found")
    }

    return res
    .status(200)
    .json(new apiResponse("fetched all the catogery sucessfully",200,catogery))
})

export {addCatogery,deleteCatogery,getAllCatogery}