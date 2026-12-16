export class apiResponse{
    constructor(
        message="",
        statusCode=200,
        data=null,
    ){
        this.statusCode=statusCode < 400
        this.data=data
        this.message=message
        this.success=true
    }
}