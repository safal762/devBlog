import mongoose,{Schema} from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";
const postSchema= new Schema({
    author:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    category:{
        type:Schema.Types.ObjectId,
        ref:"Category"
    },
    title:{
        type:String,
        required:[true,"title is required"]
    },
    slug:{
        type:String,
    },
    content:{
        type:String,
        require:[true,"content is required"],
    },
    coverImage:{
        type:String,
        required:[true,"cover image is required"],
    },
    status:{
        type:Boolean,
        deafult:true
    },
    views:{
        type:Number,
        deafult:0
    },
    publishedAt:{
        type:Date
    }
},{timestamps:true})

postSchema.plugin(mongooseAggregatePaginate)
export const Post=mongoose.model("Post",postSchema)