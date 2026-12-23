import mongoose,{Schema} from "mongoose";

const categorySchema= new Schema({
    name:{
        type:String,
        required:[true,"catogery name is required"]
    },
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    slug:{
        type:String,
        required:[true,"slug is required"],
        unique:true
    },
    description:{
        type:String,
    },
},{timestamps:true})


export const Category=mongoose.model("Category",categorySchema)