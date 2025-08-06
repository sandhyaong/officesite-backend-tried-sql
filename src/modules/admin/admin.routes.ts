import {Router} from "express";
import { verifyJWT } from "../../helpers/jwt.helper";
import { AdminWorld, getUserProfile, LoginAdminUser, registerAdminUser } from "./admin.controller";

export const adminRouter = Router();

adminRouter.get('',AdminWorld);
adminRouter.post('/register', registerAdminUser);
adminRouter.post('/login',LoginAdminUser);
adminRouter.get('/userProfile', verifyJWT ,getUserProfile )