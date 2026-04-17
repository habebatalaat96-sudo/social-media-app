
import type { Request, Response, NextFunction } from "express"

import { SignUpRequestBody } from "./auth.dto"

import { AppError } from "../../common/utils/global-error-handler"
import userModel, { IUser } from "../../DB/models/user.model"
import { HydratedDocument, Model, Types } from "mongoose"
import { ISignUpType } from "./auth.validation"
import BaseRepository from "../../DB/repository/base.repository"
import UserRepository from "../../DB/repository/user.repository"
import { Compare, Hash } from "../../common/security/hash"
import { encrypt } from "../../common/security/encrypt.security"
import { generateOTP, sendEmail } from "../../common/utils/Email/sendEmail"
import { emailTemplate } from "../../common/utils/Email/email.template"
import { generate_token } from "../../common/security/security"
import { ProviderEnum } from "../../common/enum/user.enum"
import { get, setValue } from "../../DB/redis/redis.service"

interface AuthRequest extends Request {
          user?: IUser;
        }
class AuthService {

    

    private readonly _userModel = new UserRepository()
    constructor() { }

    signup = async (req: Request, res: Response, next: NextFunction) => {

        let { userName, email, password, cPassword, age, phone }: ISignUpType = req.body
        console.log(req.body);
        console.log(email);


        await this._userModel.checkUser(email)

        const user: HydratedDocument<IUser> = await this._userModel.create({
            userName,
            email,
            password: Hash({ plain_text: password }),
            age,
            phone: phone ? encrypt(phone) : null

        } as Partial<IUser>)

        const otp = await generateOTP()
        await sendEmail({ to: email, subject: "Email Confirmation", html: emailTemplate(otp) })
        res.status(200).json({ message: "signup successfully", data: user })
    }

    signin = async (req: Request, res: Response, next: NextFunction) => {

        let { email, password } = req.body

        let existUser = await this._userModel.findOne({
            filter: { email },
            projection: {}
        })

        console.log({ email, password })

        if (existUser) {

            const isMatched = Compare({ plain_text: password, cipher_text: existUser.password })

            let token = generate_token(existUser)

            if (isMatched) {
                res.status(200).json({ existUser, token })
            }
        }
        throw new AppError("user not found")
    }

    
     getProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {

         

    const key = `profile :: ${req.user!._id}`
    const userExist = await get(key)
    if(userExist){
        return res.json({res , data:userExist})
    }

    await setValue ({key , value: JSON.stringify(req.user), ttl:60})
    return res.json ({ data:req.user})
    
}


}





export default new AuthService()