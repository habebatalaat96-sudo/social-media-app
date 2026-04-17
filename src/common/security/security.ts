import jwt from 'jsonwebtoken'
import {randomUUID} from "crypto"
import { JWT_ADMIN_SIGNATURE, JWT_USER_SIGNATURE } from '../../config/config.service'
import { IUser } from '../../DB/models/user.model'

export const generate_token = (user :IUser)=>{


    const jwtid = randomUUID()
    let signature : string
            let audience : string
            switch (user.role) {
                case "admin":
                    signature = JWT_ADMIN_SIGNATURE
                    audience = "Admin"
                    break
    
                default:
                    signature = JWT_USER_SIGNATURE
                    audience = "User"
                    break
            }
    
    
              let token = jwt.sign({ id: user._id }, signature, {
                            expiresIn: 30*60,
                            // // notBefore:"30s", // after 30 s hysht3l ,
                            // issuer: host,  // ana 5arg mneen ,
                            jwtid,
                            audience
                        })
                        return token
}

export const decodeToken =(token:string , decoded :any)=>{

    let signature :string

switch (decoded.aud){ 
    case "admin":
        signature = JWT_ADMIN_SIGNATURE
        break

    default:
        signature = JWT_USER_SIGNATURE
        break    
}


let decodedData = jwt.verify(token , signature)
return decodedData
}