
import { model, Schema } from "mongoose";
import { MeetTheTeamModel } from "../models";

const MeetTheTeamSchema = new Schema<MeetTheTeamModel>({
    Name: { type: String, required: [true, "Name is Required"], unique: true},
    phoneNo: {
      type: String,
      required: [true, "Phone is Required"],
      minLength: [10, "Phone must not be of atleast 10 character"],
      unique: true
    },
    image: {
      // type: {
      //   data: Buffer,
      //   contentType: String,
      // },
      type:{
        name:String,
        url:String,
      },
      required: [true, "Image is Required"],
    },
  })

  model("MeetTeamEmp",MeetTheTeamSchema);