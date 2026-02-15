export const catchAsyncError = (theFunction)=>{
    return (req,res,next)=> {
        Promise.resolve(theFunction(res,req,next)).catch(next);
        
    }
}