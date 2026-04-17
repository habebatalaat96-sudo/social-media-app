

import { Router } from "express"
import AuthService from "./auth.service";
import { Validation } from "../../common/middleware/validation";
import { signInSchema, signUpSchema } from "./auth.validation";
import { auth } from "../../common/middleware/auth";
import { authorization } from "../../common/middleware/authorization";
import { RoleEnum } from "../../common/enum/user.enum";

const authRouter = Router()

authRouter.post("/signup" , Validation(signUpSchema),AuthService.signup )
authRouter.post("/signin"  ,Validation(signInSchema),AuthService.signin )
authRouter.get("/get-profile" ,auth,authorization([RoleEnum.user]) ,AuthService.getProfile )

export default authRouter