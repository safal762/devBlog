import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiResponse } from "../utils/ApiResponse.js";
import { apiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import otpGenerator from "otp-generator"
const generateRefreshAndAccessTokens=async(userId)=>{
        const user= await User.findById(userId)
      const   accessToken= user.generateAccessTokens() 

      const   refreshToken= user.generateRefreshTokens()

        user.refreshToken=refreshToken
        await user.save({validateBeforeSave:false})

        return{
            accessToken,
            refreshToken
        }

}

const registerUser = asyncHandeler(async (req, res) => {
  const { username, email, fullname, bio, password } = req.body;
  const avatar  = req.file?.filename;
  if (!username) {
    throw new apiError(400, "username is required");
  }

  if (!email || !fullname) {
    throw new apiError(400, "email and fullname both required");
  }

  if (!password) {
    throw new apiError(400, "bio and password both are required");
  }

  if (!avatar) {
    throw new apiError(400, "avatar is required");
  }

  const opt=otpGenerator.generate(6,{upperCaseAlphabets:false,specialChars:false})

  const selecteduser = await User.create({
    username,
    email,
    fullname,
    bio,
    password,
    avatar,
    isVerified: false,
  })


  if (!selecteduser) {
    throw new apiError(404, "user not found");
  }

  const user=await User.findById(selecteduser._id).select("-password -refreshtoken")

  return res
    .status(200)
    .json(new apiResponse("register user sucessfully",200, user ));
});

const login= asyncHandeler(async(req,res)=>{
    const {username,password}=req.body
    console.log(username)
    console.log(req.body)

    if((!username || !password)){
        throw new apiError(400,"username and password are required")
    }

    const user= await User.findOne({username})

    const {accessToken,refreshToken}= await generateRefreshAndAccessTokens(user._id)

    const isPasswordCorrect= await user.isPasswordCorrect(password)

    if(!isPasswordCorrect){
        throw new apiError(401,"password is incorrect ")
    }

    if((!refreshToken || !accessToken)){
        throw new apiError(500,"something went wrong while creating the tokens")
    }
              const loggedUser= await User.findByIdAndUpdate(
                user._id,
                {
                    $set:{
                        refreshToken:refreshToken
                    }
                },
                {
                    new:true
                }

              ).select("-password -refreshToken")
 
    const options={
        httpOnly:true,
        secure:true
    }

    return res
    .status(200)
    .cookie("accessToken",accessToken,options)
    .cookie("refreshToken",refreshToken,options)
    .json(new apiResponse("user logged in sucessfully",200,loggedUser))
})



export { registerUser,login };
