"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeToken = exports.generate_token = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = require("crypto");
const config_service_1 = require("../../config/config.service");
const generate_token = (user) => {
    const jwtid = (0, crypto_1.randomUUID)();
    let signature;
    let audience;
    switch (user.role) {
        case "admin":
            signature = config_service_1.JWT_ADMIN_SIGNATURE;
            audience = "Admin";
            break;
        default:
            signature = config_service_1.JWT_USER_SIGNATURE;
            audience = "User";
            break;
    }
    let token = jsonwebtoken_1.default.sign({ id: user._id }, signature, {
        expiresIn: 30 * 60,
        jwtid,
        audience
    });
    return token;
};
exports.generate_token = generate_token;
const decodeToken = (token, decoded) => {
    let signature;
    switch (decoded.aud) {
        case "admin":
            signature = config_service_1.JWT_ADMIN_SIGNATURE;
            break;
        default:
            signature = config_service_1.JWT_USER_SIGNATURE;
            break;
    }
    let decodedData = jsonwebtoken_1.default.verify(token, signature);
    return decodedData;
};
exports.decodeToken = decodeToken;
