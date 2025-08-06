import { connect } from "mongoose";
import * as Schemas from "../schemas";
try{
    connect(process.env.DBURL ?? '')
    Schemas;
    console.log("Mongodb connection successful");
} catch(error){
    console.error(error);
}