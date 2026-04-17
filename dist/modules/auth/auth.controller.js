"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_service_1 = __importDefault(require("./auth.service"));
const validation_1 = require("../../common/middleware/validation");
const auth_validation_1 = require("./auth.validation");
const auth_1 = require("../../common/middleware/auth");
const authorization_1 = require("../../common/middleware/authorization");
const user_enum_1 = require("../../common/enum/user.enum");
const authRouter = (0, express_1.Router)();
authRouter.post("/signup", (0, validation_1.Validation)(auth_validation_1.signUpSchema), auth_service_1.default.signup);
authRouter.post("/signin", (0, validation_1.Validation)(auth_validation_1.signInSchema), auth_service_1.default.signin);
authRouter.get("/get-profile", auth_1.auth, (0, authorization_1.authorization)([user_enum_1.RoleEnum.user]), auth_service_1.default.getProfile);
exports.default = authRouter;
