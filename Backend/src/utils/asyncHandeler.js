
export const asyncHandeler= (requestHandeler)=> async(req,res,next)=>{
try {
    return await requestHandeler(req,res,next)
} catch (error) {
        console.log("asyncHandeler :: error ::",error)
        next(error) // this forwards the error to express
}
}