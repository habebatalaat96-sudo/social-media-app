
import zod from "zod"
import { GenderEnum } from "../../common/enum/user.enum";

export const signUpSchema = {
    body : zod.object({
         userName : zod.string({error:"userName is required"}) ,
            email : zod.email() ,
            password : zod.string(),
            cPassword : zod.string(),
            age : zod.number(),
            gender : zod.enum(GenderEnum).optional(),
            address : zod.string().optional(),
            phone : zod.string().optional()

        
    })
    // .refine((data)=>{

    //     return data.password == data.cPassword
    // },{
    //     message: "password do not match" , 
    //     path : ["cPassword"]
    // })

    .superRefine((data,ctx)=>{

        console.log(data);
        if(data.password !== data.cPassword){
            ctx.addIssue({
                code: "custom",
                path : ["cPassword"],
                message : "password do not match"

            })
        }
    })
}

export const signInSchema = {
     body : zod.object({
            email : zod.email() ,
            password : zod.string()
     })

}

export type ISignUpType = zod.infer<typeof signUpSchema.body>