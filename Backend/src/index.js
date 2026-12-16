import { app } from "./app.js";
import { connectDb } from "./db/index.js";


connectDb()
.then(function(){
    app.listen(process.env.PORT || 8000,()=>{  // starts our server after database is connected 
        console.log(`app is listining  at port ${process.env.PORT || 8000}`)
    })
})
.catch(function(error){
    console.log("Error while starting the application:",error)
})