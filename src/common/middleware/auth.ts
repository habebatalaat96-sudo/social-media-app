import { Request, Response, NextFunction } from "express"
import jwt, { JwtPayload } from "jsonwebtoken"
import { decodeToken } from "../security/security"
import fs from "fs"
import userModel from "../../DB/models/user.model"
import { get } from "../../DB/redis/redis.service"
import { IUser } from "../../DB/models/user.model"
import { AppError } from "../utils/global-error-handler"
import { Model } from "mongoose"

export interface AuthRequest extends Request {
  user?: IUser;
  decoded?: JwtPayload;
}

export const auth = async (req: AuthRequest,
    res: Response,
   next: NextFunction) => {

 
let authorization = req.headers.authorization
    if (!authorization) {
        throw new AppError("un authorizedDDD" , 401)
    }

    let decoded = jwt.decode(authorization)

    let decodedData = decodeToken(authorization, decoded) 
    if (typeof decodedData === "string") {
    throw new AppError("Invalid token");
}
    const user = await (userModel as Model<IUser>).findById(decodedData.id)
 
    
    if (!user) {
         throw new AppError("user not found")
    }

    if(user?.changeCredential?.getTime() > (decodedData.iat as number) * 1000){
        throw new Error ("inValid token payload")
    }

    const revokeToken = await get(`revoke_token::${user._id}::${decodedData.jti}`)

    if(revokeToken){
                throw new Error ("inValid token revoke")

    }
    
    req.user = user ;
    req.decoded = decodedData 
    next()
}














// // نعمل extend للـ Request
// interface AuthRequest extends Request {
//     user?: IUser
//     decoded?: JwtPayload | any
// }

// const publicKey: string = fs.readFileSync("./public.key", "utf-8")

// export const auth = async (
//     req: AuthRequest,
//     res: Response,
//     next: NextFunction
// ): Promise<void> => {

//     let { authorization } = req.headers as { authorization?: string }

//     if (!authorization) {
//         throw new Error("Unauthorized")
//     }

//     // decode بيرجع string | object | null
//     const decoded = jwt.decode(authorization) as JwtPayload | null

//     if (!decoded) {
//         throw new Error("Invalid token")
//     }


//     const decodedData = decodeToken(authorization, decoded)

//     const user = await userModel.findById(decodedData.id)

//     if (!user) {
//         throw new Error("User not found")
//     }

//     if (
//         user?.changeCredential &&
//         decoded.iat &&
//         user.changeCredential.getTime() > decoded.iat * 1000
//     ) {
//         throw new Error("Invalid token payload")
//     }

//     const revokeToken = await get(
//         `revoke_token::${user._id}::${decoded.jti}`
//     )

//     if (revokeToken) {
//         throw new Error("Invalid token revoke")
//     }

//     req.user = user
//     req.decoded = decodedData

//     next()
// }