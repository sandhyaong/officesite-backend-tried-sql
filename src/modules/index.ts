import {NextFunction, Request, Response, Router} from "express";
import { adminRouter } from "./admin/admin.routes";
import { categoryRoutes } from "./category/category.routes";
import { TeamRoutes } from "./Meet-The-Team/meet-the-team.routes";
import { galleryRoutes } from "./Gallery/gallery.routes";

export const mainRouter = Router();

mainRouter.use("/admin",adminRouter);
mainRouter.use("/gallery",galleryRoutes);
mainRouter.use("/category",categoryRoutes);
mainRouter.use("/team",TeamRoutes)

mainRouter.use((err:any, req:Request, res:Response, next:NextFunction)=>{
    switch(err.name){
        case "ValidationError":
        return res.status(400).json({message:Object.values(err.errors).map((obj:any)=>obj.message) //you can use return in place if break;
        });
        case "CastError" :
            // return res.status(400).json({message:err.message});
            return res.status(400).json({message:`data with ${err.path} : ${err.value} did not match`})
            default :
            return res.status(500).json({message:"Server Error", err});
    }
   
    // res.send(err)
})