class ErrorHandler extends Error{
    constructor(message, statusCode){
        super(message);
        this.statusCode = statusCode ; 
    };
};

export const errorMiddleware = (err,req,res,next) => {
    err.statusCode = statusCode || 500;
    err.message = err.message || "internal server error";
 

    if(err.name == "CastError"){
        const message = `Invalid ${err.path}`;
        err = new ErrorHandler(message, 400);
    }


    if(err.name == "JsonWebTokenError"){
        const message = `Json Web Token is invalid, try Again  ${err.path}`;
        err = new ErrorHandler(message, 400);
    }


    if(err.name == "TokenExpiredError"){
        const message = `Json Web Token is invalid, try Again  ${err.path}`;
        err = new ErrorHandler(message, 400);
    }


    if(err.code == 11000){
        const message = `Duplicate${Object.keys(err.keyValue)} entered`;
        err = new ErrorHandler(message, 400);
    }

    return req.status(err.statusCode).json({
        success : false,
        message : err.message
    });
    };

    export default ErrorHandler