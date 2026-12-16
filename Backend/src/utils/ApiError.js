
export class apierror extends Error{
constructor(
    message="something went wrong",
    statuscode=500,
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