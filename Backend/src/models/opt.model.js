import mongoose,{Schema} from "mongoose";
import bcrypt from "bcrypt"
const otpSchema= new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    email:{
         type:String,
        required:true,
        lowercase:true,
        unique:true,
        trim:true,
        match:[/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/, "Please provide a valid email address"]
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

otpSchema.pre("save", async function(){
if (!this.isModified('otpHash')) return
    this.otpHash= await bcrypt.hash(this.otpHash,10)
})

otpSchema.methods.isOtpCorrect=async function (otp) {
    return await bcrypt.compare(otp,this.otpHash)
}

export const Otp=mongoose.model("Otp",otpSchema)