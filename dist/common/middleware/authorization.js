"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorization = void 0;
const authorization = (roles = []) => {
    return async (req, res, next) => {
        if (!req.user) {
            throw new Error("User not found");
        }
        const role = req.user.role;
        if (!role || !roles.includes(role)) {
            throw new Error("Unauthorized");
        }
        next();
    };
};
exports.authorization = authorization;
