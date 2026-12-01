const errorMiddleware = (err, req, res, next) => {
    try{
        let errror = { ...err };
        errror.message = err.message;
        
        // Log to console for dev
        console.error(err);

        // Mongoose bad ObjectId
        if (err.name === 'CastError') {
            const message = `Resource not found with id of ${err.value}`;
            errror = new Error(message);
            errror.statusCode = 404;
        }
        
        // Mongoose duplicate key
        if (err.code === 11000) {
            const message = 'Duplicate field value entered';
            errror = new Error(message);
            errror.statusCode = 400;
        }

        // Mongoose validation error
        if (err.name === 'ValidationError') {
            const message = Object.values(err.errors).map((val) => val.message);
            errror = new Error(message.join(', '));
            errror.statusCode = 400;
        }
        res.status(errror.statusCode || 500).json({
            success: false,
            error: errror.message || 'Server Error',
        });
    }catch (error) {
     next(error);
}
};
export default errorMiddleware;

// Create a subscription -> middleware (check for renewal date) -> middleware (check for errors)-> next ->controllers
