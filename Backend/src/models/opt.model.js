import mongoose,{Schema} from "mongoose";
import bcrypt from "bcrypt"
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

otpSchema.pre("save",  function(){
    return bcrypt.hash(this.otpHash,10)
})

otpSchema.methods.isOtpCorrect=async function (otp) {
    return await bcrypt.compare(otp,this.otpHash)
}

export const Otp=mongoose.model("Otp",otpSchema)