import mongoose,{Schema, schema} from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
const userSchema= new schema({
    username:{
        type:String,
        required: [true, "Username is required"],
        lowercase:true,
        unique:true,
        trim:true,
        match:[/^[a-z0-9_]{3,20}$/, "Username must be 3-20 characters and contain only letters, numbers, or underscores"],
        index:true
    },
    email:{
        type:String,
        required:true,
        lowercase:true,
        unique:true,
        trim:true,
        match:[/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/, "Please provide a valid email address"]

    },
    fullname:{
        type:String,
        required:[true,"fullname is required"],
    },
    avatar:{
        type:String,
        required:[true,"avatar is required"]
    },
    bio:{
        type:String
    },
    password:{
        type:String,
        required:[true,"password is required"],
        match:[/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special character"]
    },
    refreshToken:{
        type:String
    },
    myBlog:[
       {
         type:Schema.Types.ObjectId,
         ref:"Post"
       }
    ],
    isVerified:{
        type:Boolean
    }
},{timestamps:true})

userSchema.pre("save", async function(){ // when you create a user you create a mongoose document with that value
    if(!this.isModified("password")) return
    this.password= await  bcrypt.hash(this.password,10)  // this refers to that document inside the middleware and we are using pre middleware 
})

userSchema.methods.isPasswordCorrect=async function(password){
    return await bcrypt.compare(password,this.password)
}

userSchema.methods.generateRefreshTokens=function(){
    return jwt.sign(
        {
            _id:this._id
    },
    process.env.REFRESH_TOKEN_SECRET,

    {
        expiresIn:process.env.REFRESH_TOKEN_EXPIRY
    }


)
}
    userSchema.methods.generateAccessTokens=function(){
        return jwt.sign(
            {
                _id:this._id,
                fullname:this.fullname,
                username:this.username
            },
            process.env.ACCESS_TOKEN_SECRET,
            {
                expiresIn:process.env.ACCESS_TOKEN_EXPIRY
            }
        )
    }

export const User  = mongoose.model("User",userSchema)