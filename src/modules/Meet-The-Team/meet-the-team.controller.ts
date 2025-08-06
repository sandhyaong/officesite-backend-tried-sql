import { NextFunction, Request, Response } from "express";
import { MeetTheTeamModel } from "../../models";
import {
  addTeam,
  deleteTeamEmp,
  getAllTeamEmp,
  updateMeetTeam,
} from "./meet-the-team.service";

// CreaeTeam******************
const CreateTeamEmp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const team: any = await addTeam(mapTeam(req.body), next);
  if (team?.message)
    return res.status(team.status ?? 400).json({ message: team.message });
  else if (team) {
    return res.status(201).json(mapTeam(team));
  }
};
// GetAllTeamEmp *********************
const watchAllTeamEmp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const getTeam: any = await getAllTeamEmp(next);
  if (getTeam?.message)
    return res.status(getTeam.status ?? 400).json({ message: getTeam.message });
  else if (getTeam) {
    return res
      .status(200)
      .json(getTeam.map((team: MeetTheTeamModel) => mapTeam(team)));
  }
};
// DeletebyId********************************
const deleteTeamById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const delTeam: any = await deleteTeamEmp(mapTeam(req.body), next);
  if (delTeam?.message)
    return res.status(delTeam.status ?? 400).json({ message: delTeam.message });
  else if (delTeam) {
    return res.status(201).json(mapTeam(delTeam));
  }
};
// UpdateTeamByID*****************************
const updateTeam = async (req: Request, res: Response, next: NextFunction) => {
  const updateTeamId: any = await updateMeetTeam(mapTeam(req.body), next);
  if (updateTeamId?.message)
    return res
      .status(updateTeamId.status ?? 400)
      .json({ message: updateTeamId.message});
  else if (updateTeamId) {
    return res.status(201).json(mapTeam(updateTeamId));
  }
};

// Export********************
export { CreateTeamEmp, watchAllTeamEmp, deleteTeamById, updateTeam };

const mapTeam = (MeetTheTeam: MeetTheTeamModel) => {
  const { _id, Name, phoneNo, image } = MeetTheTeam;
  return { _id, Name, phoneNo, image };
};
