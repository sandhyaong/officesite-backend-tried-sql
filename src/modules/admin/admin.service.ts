import { compareSync } from "../../helpers";
import { NextFunction } from "express";
import { model } from "mongoose";
import { AdminModel } from "../../models";

const userModel = model('Admin');

const adduser = async(userobj:AdminModel, next:NextFunction)=>{
    try { 
        const user = await new userModel(userobj).save();
        return user;    
    } catch (error:any) {
        if(error.code===11000){
            return {message:"duplicate key error"}
        }
        next(error)
    }
}
// Login************************************************
const Loginadduser = async(userobj:AdminModel, next:NextFunction)=>{
    try { 
        const varifiedUser=  await userModel.findOne({email:userobj.email})
             if(varifiedUser){
                 if(compareSync(userobj.password as string,varifiedUser.password as string)){
                    return varifiedUser as AdminModel
                }else{
                    return{message:"Unauthorized User",status:401}
                }
             }
             else return {message:"user not found",status:404}
    } catch (error:any) {
        console.log(error);
    }
}

// GetUserById*********************************************************
const getUserById = async (id:string, next: NextFunction) => {
    try {
        const user = await userModel.findById(id);
        if(user){
            return user as AdminModel
        } else {
            return { message: "user not found", status: 404 }
        }
    } catch (error) {
        next(error)
    }
}
//Export**********************
export{
    adduser,
    Loginadduser,
    getUserById
}