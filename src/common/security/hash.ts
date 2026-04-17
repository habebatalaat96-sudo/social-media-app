
import { hash , compare, hashSync, compareSync } from "bcrypt"
import { SALT } from "../../config/config.service"


// export const generateHash = async (planText: string)=>{

//     const hashedPassword = await hash(planText , SALT)
//     return hashedPassword
// }

// export const compareHash = async(planText:string , hash :string)=>{

//     const isMatched = await compare(planText , hash)
//     return isMatched
// }


export function Hash ({plain_text , SALT}
     : {plain_text : string , SALT ?: number}
    
    ):string{
        return hashSync(plain_text.toString() , Number(SALT))
    }


    export function Compare ({plain_text , cipher_text}
     : {plain_text : string , cipher_text : string}
    
    ):boolean{
        return compareSync(plain_text , cipher_text)
    }

// export const hashOtp = async (planText)=>{

//     const hashedOtp = await hash(planText , +env.salt)
//     return hashedOtp
// }