
import type { Request, Response, NextFunction } from "express"

import { ZodType } from "zod";

import { AppError } from "../utils/global-error-handler";
import { error } from "node:console";

type reqType = keyof Request
type schemaType = Partial<Record<reqType, ZodType>>

export const Validation = (schema: schemaType) => {
    return async (req: Request, res: Response, next: NextFunction) => {

        const errorValidation = []
        for (const key of Object.keys(schema) as reqType[]) {
            if (!schema[key]) continue

            const result = await schema[key].safeParseAsync(req[key])
            if (!result.success) {
                errorValidation.push(result.error.message)
            }
        }
        if (errorValidation.length > 0) {
            throw new AppError(JSON.parse(errorValidation as unknown as string), 400)
        }
        next()

    }
}