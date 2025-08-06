import { genSalt, hash,compareSync } from "bcryptjs";
import { Response, Request, NextFunction } from "express";
export {genSalt,hash,compareSync}

export const corsHelper = (req: Request, res: Response, next: NextFunction)=> {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', '*');
    res.setHeader('Access-Control-Allow-Methods', '*');
    next()
}

export * from "./jwt.helper";