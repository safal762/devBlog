import mongoose,{Schema} from "mongoose";

const bookmarkSchema= new Schema({
    post:{
        type:Schema.Types.ObjectId,
        ref:"Post"
    },
    user:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
},{timestamps:true})

export const Bookmark=mongoose.model("Bookmark",bookmarkSchema)