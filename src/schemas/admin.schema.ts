import { Schema, model } from "mongoose";
import { AdminModel } from "../models";
import { LoginAdminModel } from "../models";
import { genSalt, hash } from "../helpers";
import { appendFile } from "fs";

const AdminSchema = new Schema<AdminModel>({
  fullName: { type: String, required: [true, "Full name is Required"] },
  email: { type: String, required: [true, "Email is Required"], unique: true },
  password: {
    type: String,
    required: [true, "Password is Required"],
    minLength: [6, "Password must not be of atleast 6 character"],
    maxLength: [14, "Password can be of 14 character"],
  },
});
// Login***************************
const LoginAdminSchema = new Schema<LoginAdminModel>({
  email: { type: String, required: [true, "Email is Required"], unique: true },
  password: {
    type: String,
    required: [true, "Password is Required"],
    minLength: [6, "Password must not be of atleast 6 character"],
    maxLength: [14, "Password can be of 14 character"],
  },
});

const emailPattern = new RegExp(
  /^\w+[+.\w-]*@([\w-]+\.)*\w+[\w-]*\.([+.\w-]{2,}|\d+)$/i
);

AdminSchema.path("email").validate(
  (val) => emailPattern.test(val),
  "Invalid Email Address"
);
AdminSchema.pre("save", function (next) {
  // console.log(this.password);
  // this.password="1111111"
  // this.password
  const salt = genSalt(10, (err, salt) => {
    if (err)
      appendFile(
        "/errorLog.txt",
        `on generate salt with -> ${err.message}`,
        (err) => console.log(err)
      );
    else
      hash(this.password, salt, (err, hashedVal) => {
        if (err)
          appendFile(
            "/errorLog.txt",
            `on hash with ${salt} for ${this.password} as ${err.message}`,
            (err) => console.log(err)
          );
        this.password = hashedVal;
        console.log(salt)
        next();
      });
  });
});

AdminSchema.method("varifyPassword",(password:string)=>{return true})


model("Admin", AdminSchema);
model("Login", LoginAdminSchema);
