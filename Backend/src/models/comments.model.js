import mongoose,{Schema} from "mongoose";


const commentSchema= new Schema({
    post:{
        type:Schema.Types.ObjectId,
        ref:"Post"
    },
    author:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    comment:{
        type:String,
        required:[true,"content is required"]
    }
},{timestamps:true})

export const Comment=mongoose.model("Comment",commentSchema)