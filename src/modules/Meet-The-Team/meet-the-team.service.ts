import { NextFunction } from "express";
import { model } from "mongoose";
import { MeetTheTeamModel } from "../../models";


const MyTeam = model<MeetTheTeamModel>('MeetTeamEmp');

// PostAllTeam****************************
const addTeam =  async (Team:MeetTheTeamModel, next: NextFunction )=> {
    try {
        if(Team.image)
        Team.image.url = 'http://localhost:3500'+ '/img/'+ Team.image.name
        const TeamObj = (await new MyTeam(Team).save())
        return TeamObj
    } catch (error: any) {
        if(error.code === 11000) {
            return {message: `A Team with name ${Team.Name} already exist`, status: 400}
        }
        next(error)
    }
}

// GetAllTEam***************
const getAllTeamEmp =  async ( next: NextFunction )=> {
    try {
        const TeamObj = await MyTeam.find()
        return TeamObj
        } catch (error) {
        next(error)
    }
}

// DeletebyId*******************
const deleteTeamEmp = async (Team:MeetTheTeamModel, next:NextFunction)=>{
   try{
    if(Team._id){
        const teamObjDel = await MyTeam.findByIdAndDelete(Team._id)
        if(teamObjDel){
            return  {Data:teamObjDel,message: `A Team with name ${Team.Name} Deleted`, status: 200}
        }
        return {message:"id not found"} 
    }
    else{
        return {message:"id is required"}
    }
} catch (error) {
    next(error)
}
   }
// UpdateTeamById***************************************
const updateMeetTeam = async ( Team:MeetTheTeamModel, next: NextFunction )=> {
    try {
        if(Team._id){

            const updateTeamObj = await MyTeam.findByIdAndUpdate(Team._id,Team, { "new": true} )
         
            if(updateTeamObj){
                return {Data:updateTeamObj,message: `A Team with name ${Team.Name} Updated`, status: 200}

            }
            return {message:"id not found"} 
        }
        else{
            return {message:"id is required"}
        }
    } catch (error) {
        next(error)
    }
}
// Export*****************
export {
    addTeam,
    getAllTeamEmp,
    deleteTeamEmp,
    updateMeetTeam
}