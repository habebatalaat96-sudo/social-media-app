

import strict from "assert/strict"
import {config} from "dotenv"
import { resolve } from "path"
import { string } from "zod"

const NODE_ENV = process.env.NODE_ENV  // production , development
config({path : resolve(__dirname , `../../.env.${NODE_ENV}`)})

export const PORT:number = Number(process.env.PORT) || 7000

export const MONGO_URL:string = process.env.MONGO_URL!

export const SALT : number = Number(process.env.SALT)

export const EMAIL : string =  process.env.EMAIL!

export const PASSWORD : string = process.env.PASSWORD!

export const JWT_ADMIN_SIGNATURE : string = process.env.JWT_ADMIN_SIGNATURE!
export const JWT_USER_SIGNATURE : string = process.env.JWT_USER_SIGNATURE!
