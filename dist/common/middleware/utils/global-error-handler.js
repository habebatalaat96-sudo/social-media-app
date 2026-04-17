"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = exports.AppError = void 0;
class AppError extends Error {
    message;
    ststusCode;
    constructor(message, ststusCode = 500) {
        super(message);
        this.message = message;
        this.ststusCode = ststusCode;
        this.message = message;
        this.ststusCode = ststusCode;
    }
}
exports.AppError = AppError;
const globalErrorHandler = (err, req, res, next) => {
    console.log(err.cause);
    const status = err.cause || 500;
    res.status(status).json({
        messge: err.message,
        status,
        stack: err.stack
    });
};
exports.globalErrorHandler = globalErrorHandler;
