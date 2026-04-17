

import {  PopulateOptions, QueryOptions, UpdateQuery } from "mongoose";
import { ProjectionType, QueryFilter } from "mongoose";
import { HydratedDocument, Model, Types } from "mongoose";
import { AppError } from "../../common/utils/global-error-handler";
import userModel, { IUser } from "../models/user.model";
import BaseRepository from "./base.repository";

class UserRepository extends BaseRepository<IUser> {


    constructor(protected readonly model:Model<IUser>= userModel){

        super(model)
    }


     async checkUser(email :string){
           const emailExist = await this.model.findOne({email})
                    console.log(emailExist , "EE");
                    
                if(emailExist){
                    throw new AppError("email already exist" , 409);
                    
                }
                
    }



    

}






export default UserRepository

