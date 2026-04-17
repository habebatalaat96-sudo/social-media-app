"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const security_1 = require("../security/security");
const user_model_1 = __importDefault(require("../../DB/models/user.model"));
const redis_service_1 = require("../../DB/redis/redis.service");
const global_error_handler_1 = require("../utils/global-error-handler");
const auth = async (req, res, next) => {
    let authorization = req.headers.authorization;
    if (!authorization) {
        throw new global_error_handler_1.AppError("un authorizedDDD", 401);
    }
    let decoded = jsonwebtoken_1.default.decode(authorization);
    let decodedData = (0, security_1.decodeToken)(authorization, decoded);
    if (typeof decodedData === "string") {
        throw new global_error_handler_1.AppError("Invalid token");
    }
    const user = await user_model_1.default.findById(decodedData.id);
    if (!user) {
        throw new global_error_handler_1.AppError("user not found");
    }
    if (user?.changeCredential?.getTime() > decodedData.iat * 1000) {
        throw new Error("inValid token payload");
    }
    const revokeToken = await (0, redis_service_1.get)(`revoke_token::${user._id}::${decodedData.jti}`);
    if (revokeToken) {
        throw new Error("inValid token revoke");
    }
    req.user = user;
    req.decoded = decodedData;
    next();
};
exports.auth = auth;
