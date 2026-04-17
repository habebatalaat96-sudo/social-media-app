"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const global_error_handler_1 = require("../../common/utils/global-error-handler");
const user_repository_1 = __importDefault(require("../../DB/repository/user.repository"));
const hash_1 = require("../../common/security/hash");
const encrypt_security_1 = require("../../common/security/encrypt.security");
const sendEmail_1 = require("../../common/utils/Email/sendEmail");
const email_template_1 = require("../../common/utils/Email/email.template");
const security_1 = require("../../common/security/security");
const redis_service_1 = require("../../DB/redis/redis.service");
class AuthService {
    _userModel = new user_repository_1.default();
    constructor() { }
    signup = async (req, res, next) => {
        let { userName, email, password, cPassword, age, phone } = req.body;
        console.log(req.body);
        console.log(email);
        await this._userModel.checkUser(email);
        const user = await this._userModel.create({
            userName,
            email,
            password: (0, hash_1.Hash)({ plain_text: password }),
            age,
            phone: phone ? (0, encrypt_security_1.encrypt)(phone) : null
        });
        const otp = await (0, sendEmail_1.generateOTP)();
        await (0, sendEmail_1.sendEmail)({ to: email, subject: "Email Confirmation", html: (0, email_template_1.emailTemplate)(otp) });
        res.status(200).json({ message: "signup successfully", data: user });
    };
    signin = async (req, res, next) => {
        let { email, password } = req.body;
        let existUser = await this._userModel.findOne({
            filter: { email },
            projection: {}
        });
        console.log({ email, password });
        if (existUser) {
            const isMatched = (0, hash_1.Compare)({ plain_text: password, cipher_text: existUser.password });
            let token = (0, security_1.generate_token)(existUser);
            if (isMatched) {
                res.status(200).json({ existUser, token });
            }
        }
        throw new global_error_handler_1.AppError("user not found");
    };
    getProfile = async (req, res, next) => {
        const key = `profile :: ${req.user._id}`;
        const userExist = await (0, redis_service_1.get)(key);
        if (userExist) {
            return res.json({ res, data: userExist });
        }
        await (0, redis_service_1.setValue)({ key, value: JSON.stringify(req.user), ttl: 60 });
        return res.json({ data: req.user });
    };
}
exports.default = new AuthService();
