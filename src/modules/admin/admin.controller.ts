import { NextFunction, Request, Response } from "express";
import { JWTHelper } from "../../helpers/jwt.helper";
import { AdminModel, ErrorObject } from "../../models";
import * as AdminService from "./admin.service";

interface err extends ErrorObject, AdminModel {}

const AdminWorld = (req:Request,res:Response)=>res.send("Hello World Get! from controler");

const registerAdminUser = async(req:Request, res:Response, next:NextFunction)=>{

    // const {fullName,email,password} = req.body;
    const userReq = mapUserObj(req.body);

    const user:AdminModel|any= await AdminService.adduser(userReq, next);
    if(user?.message)
    res.status(400).json({message:user.message})
    else if(user){
        res.status(201).json({data:mapUserObj(user),message:"user created successfully"})}
    // }else{
    //     res.status(500).json({message:"currently server is not responding, try again later."})
    // }
};
// Login***************************************************************

const LoginAdminUser = async(req:Request, res:Response,next:NextFunction)=>{
    const {email,password,activeSession} = req.body;
    if(await AdminService.Loginadduser({email, password},activeSession)){
        const user:AdminModel|any= await AdminService.Loginadduser({email, password},activeSession);
    if(user?.message)
    res.status(user.status ?? 400).json({message:user.message})
    else if(user){
        const jwtHelper = new JWTHelper()
        const token = jwtHelper.createToken(user._id, !activeSession)
        console.log("running")
        res.status(200).json({data:{user: mapUserObj(user), token},message:"user Login successfully"})};
    }
};
// ***********************************************************************
const getUserProfile = async(req: Request, res: Response, next: NextFunction)=> {
    const uid = req.headers.id;
  if(uid && typeof uid === "string"){
    const user: AdminModel|any  = await AdminService.getUserById(uid, next)
    if(user?.message) res.status(user.status ?? 400).json({ message: user.message });
    else if(user) res.status(200).send({user:mapUserObj(user)});
  }
}

// Export*********************************************************
export{
    AdminWorld,
    registerAdminUser,
    LoginAdminUser,
    getUserProfile
}
// ********Method*******************
function mapUserObj(userObject:AdminModel):AdminModel{
    const {fullName,email,password} = userObject;
    return {fullName,email,password}
}