import mongoose from "mongoose"
import { databaseName } from "../constants.js"

export const connectDb= async function(){
    try {
        await mongoose.connect(`${process.env.DATABASE_URL}/${databaseName}`)
        console.log(mongoose.connection.host)
    }
     catch (error) {
        console.log("error connecting to database",error)
        process.exit(1)
    }
}