import nodemailer from "nodemailer"
import { EMAIL, PASSWORD } from "../../../config/config.service"
import Mail from "nodemailer/lib/mailer/index"

export const sendEmail =async (

    mailOptions: Mail.Options

) =>{

const transporter = nodemailer.createTransport({
    service : "gmail" ,

    auth:{
        user:EMAIL ,
        pass:PASSWORD
    }
})

const info = await transporter.sendMail({
    from: `"bebo" <${EMAIL}>` ,
   ...mailOptions
})

console.log("message sent " , info.messageId);
return info.accepted.length ? true : false
}

export const generateOTP = async () =>{

    return Math.floor(100000 + Math.random() * 900000)
}