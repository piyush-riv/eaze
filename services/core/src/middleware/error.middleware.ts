import { ErrorRequestHandler } from "express";

export const errorHandler : ErrorRequestHandler=(err,req,res,next)=>{
    res.status(err.statusCode||500).json({
        success:false,
        message:err.message||"Internal Server Error",
    });
};
