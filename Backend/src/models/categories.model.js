import mongoose,{Schema} from "mongoose";

const categorySchema= new Schema({
    name:{
        type:String,
        required:[true,"catogery name is required"]
    },
    slug:{
        type:String,
        required:[true,"slug is required"]
    },
    description:{
        type:String,
    },
},{timestamps:true})


export const Category=mongoose.model("Category",categorySchema)