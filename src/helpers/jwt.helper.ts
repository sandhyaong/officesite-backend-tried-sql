import { Request, Response, NextFunction } from "express"
import { sign, verify } from "jsonwebtoken";

export class JWTHelper {
    secretKey = "Hello world"
    createToken ( id ?: string, addExpiration: boolean = true) {
        return sign({id}, "Hello world", { "expiresIn": addExpiration? "15": "1w" })
    }

    verifyToken( req: Request, res: Response, next: NextFunction ) {
        const token = req.headers?.authorization?.replace("Bearer ", "");
        if(token){
            verify(token, "Hello world", (err, decoded: any)=> {
                if(err)
                res.json({ message: err?.message })
                else if(decoded){
                    req.headers.id = decoded.id
                    next()
                }
            })
        } else {
            res.status(403).json({
                message: "no authorization header provided"
            })
        }
    }
}
export const verifyJWT = new JWTHelper().verifyToken