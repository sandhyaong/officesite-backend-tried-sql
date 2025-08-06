import { Router } from "express";
import { verifyJWT } from "../../helpers";
import { CreateTeamEmp, deleteTeamById, updateTeam, watchAllTeamEmp } from "./meet-the-team.controller";
import { upload } from "../../helpers/uploadImage.helper";

export const TeamRoutes = Router()

TeamRoutes.post('/createTeam', upload.single('image'),CreateTeamEmp )
TeamRoutes.get('/getTeam', watchAllTeamEmp )
TeamRoutes.delete('/deleteTeam/:id', deleteTeamById )
TeamRoutes.put('/updateTeam', updateTeam )
