export class apiResponse{
    constructor(
        message="",
        statusCode=200,
        data=null,
    ){
        this.message=message
        this.statusCode=statusCode 
        this.data=data
        this.success=true
        console.log(data)
    }
}

