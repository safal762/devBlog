import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiResponse } from "../utils/ApiResponse.js";
import { apiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { Otp } from "../models/opt.model.js";
import { Temporary } from "../models/temporyUser.js";


const checkOtp=asyncHandeler(async(req,res)=>{
    const {email,otp}=req.body

    if(!email || !otp){
        throw new apiError(400,"email and otp both required")
    }
 const retriveTempUser= await Temporary.findOne({email})

 if(!retriveTempUser){
    throw new apiError(404,"temp user not found")
 }

 const findUserOtp= await Otp.findOne({email})

 if(!findUserOtp){
    throw new apiError(404,"user otp not found")
 }
    const isOtpCorrect= await Otp.isOtpCorrect(otp)

    
    
    if(!isOtpCorrect){
        await Otp.findOneAndUpdate(
               email,
               {
                   $inc:{
                       attemps:1
                   }
               },
               {
                   new:true
               }
            )
        
        throw new apiError(401,"incorrect otp")
    }
   

    const selecteduser = await User.create({
    username:retriveTempUser.username,
    email:retriveTempUser.email,
    fullname:retriveTempUser.fullname,
    password:retriveTempUser.password,
    avatar:retriveTempUser.avatar,
    isVerified: true,
  })

   if (!selecteduser) {
    throw new apiError(404, "user not found");
  }

    await retriveTempUser.deleteOne()
    await findUserOtp.deleteOne()

      const user=await User.findById(selecteduser._id).select("-password -refreshtoken")

  return res
    .status(200)
    .json(new apiResponse("register user sucessfully",200, user ));

})

export {checkOtp}