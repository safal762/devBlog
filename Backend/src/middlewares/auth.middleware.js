import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";



const verifyJwt=asyncHandeler(async(req,_,next)=>{
const token =
    req.cookies?.accessToken ||
    req.headers.authorization?.replace("Bearer ", "");
    if (!token) {
    throw new apiError(401, "no accessToken found");
}

    const data=jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)

    if(!data){
        throw new apiError(401,"data not found")
    }

    req.user=data
    next() // when we use next we do not need to send response 
})

export{verifyJwt}