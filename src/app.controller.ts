import express from "express"
import type { Request, Response, NextFunction } from "express"
import cors from "cors"
import { rateLimit } from "express-rate-limit"
import helmet from "helmet"
const app: express.Application = express()
import { PORT } from "./config/config.service"
import { AppError, globalErrorHandler } from "./common/utils/global-error-handler"
import authRouter from "./modules/auth/auth.controller"
import { checkConnectionDB } from "./DB/connectionDB"
const port: number = Number(PORT)

const bootstrap = () => {



    const limiter = rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 100,
        message: "too many request from this IP , please try again later",
        handler: (req: Request, res: Response, next: NextFunction) => {

            throw new AppError("too many request from this IP , please try again later", 429)


        },
        legacyHeaders: false
    })
    app.use(express.json())
    app.use(cors(), helmet(), limiter)

    app.get("/", (req: Request, res: Response, next: NextFunction) => {
        res.status(200).json({ message: "welcome to SocialMediaApp" })

    })

    app.use('/auth', authRouter)



    app.use("{/demo}", (req: Request, res: Response, next: NextFunction) => {
        // throw new Error(`URL ${req.originalUrl} with method ${req.method} not found`)
        throw new AppError(`URL ${req.originalUrl} with method ${req.method} not found`, 404)
    })

    checkConnectionDB()

    // app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    //     console.log(err.cause);

    //     // res.status(500).json({message : "internal server error"})
    // })


    app.use(globalErrorHandler)

    app.listen(port, () => {
        console.log(`server is running on port ${port}`);

    })
}

export default bootstrap