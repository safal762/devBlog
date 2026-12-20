import mongoose,{Schema} from "mongoose";

const temporarySchema= new  Schema({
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

    password:{
        type:String,
        required:[true,"password is required"],
        match:[/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special character"]
    },
},{timestamps:true})

export const Temporary= mongoose.model("Temporary",temporarySchema)