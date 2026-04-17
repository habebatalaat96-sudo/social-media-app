import { Request, Response, NextFunction } from "express"
import { RoleEnum } from "../enum/user.enum"
import { IUser } from "../../DB/models/user.model"
import userModel from "../../DB/models/user.model"
import { Model } from "mongoose";

export interface AuthRequest extends Request {
  user?: IUser;
}
export const authorization = (roles: RoleEnum[] = [])=>{

    return  async (req: AuthRequest, res: Response, next: NextFunction) =>{

  if (!req.user) {
      throw new Error("User not found");
    }
    
       const role = req.user.role;

if (!role || !roles.includes(role)) {
  throw new Error("Unauthorized");
    
}    next()

}}

