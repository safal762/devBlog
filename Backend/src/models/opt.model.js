import mongoose,{Schema} from "mongoose";

const otpSchema= new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    otpHash:{
        type:String
    },
    attemps:{
        type:Number
    },
    isUsed:{
        type:Boolean
    }
},{timestamps:true})

export const Otp=mongoose.model("Otp",otpSchema)