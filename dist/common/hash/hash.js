"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareHash = exports.generateHash = void 0;
const bcrypt_1 = require("bcrypt");
const config_service_1 = require("../../config/config.service");
const generateHash = async (planText) => {
    const hashedPassword = await (0, bcrypt_1.hash)(planText, config_service_1.SALT);
    return hashedPassword;
};
exports.generateHash = generateHash;
const compareHash = async (planText, hash) => {
    const isMatched = await (0, bcrypt_1.compare)(planText, hash);
    return isMatched;
};
exports.compareHash = compareHash;
