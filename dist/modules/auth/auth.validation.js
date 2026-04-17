"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signInSchema = exports.signUpSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const user_enum_1 = require("../../common/enum/user.enum");
exports.signUpSchema = {
    body: zod_1.default.object({
        userName: zod_1.default.string({ error: "userName is required" }),
        email: zod_1.default.email(),
        password: zod_1.default.string(),
        cPassword: zod_1.default.string(),
        age: zod_1.default.number(),
        gender: zod_1.default.enum(user_enum_1.GenderEnum).optional(),
        address: zod_1.default.string().optional(),
        phone: zod_1.default.string().optional()
    })
        .superRefine((data, ctx) => {
        console.log(data);
        if (data.password !== data.cPassword) {
            ctx.addIssue({
                code: "custom",
                path: ["cPassword"],
                message: "password do not match"
            });
        }
    })
};
exports.signInSchema = {
    body: zod_1.default.object({
        email: zod_1.default.email(),
        password: zod_1.default.string()
    })
};
