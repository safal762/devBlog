
export class apiError extends Error{
constructor(
    statuscode=500,
    message="something went wrong",
    errors=[],
    data=null,
    stack
){
   super(message)
    this.statuscode=statuscode 
    this.errors=errors
    this.data=data
    this.success=false

    if(stack){
        this.stack=stack
    }else{
       Error.captureStackTrace(this,this.constructor)
        }
}
}