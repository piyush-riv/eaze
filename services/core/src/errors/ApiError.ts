class ApiError extends Error{
    public readonly statusCode: number;
    public readonly code: string;
    public readonly isOperational: boolean;

    constructor(
        message: string,
        statusCode: number,
        code: string,
        isOperational: boolean = true
    ){
        super(message);
        this.statusCode=statusCode;
        this.code = code;
        this.isOperational = isOperational;
        this.name = "ApiError";
        Error.captureStackTrace(this,this.constructor);
    }
}
export {ApiError}