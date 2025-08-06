import express, { json } from "express";
import * as config from "./configs";
import {mainRouter} from "./modules";
import { corsHelper } from "./helpers";
const server = express();

server.use(json({limit:"5MB"}))

server.use(json());
server.use(corsHelper);
server.use('/api',mainRouter);
server.use('/img', express.static('gallery'));

server.listen(process.env.PORT, ()=>{
    config;
    console.log("server started on port"+ process.env.PORT)
});