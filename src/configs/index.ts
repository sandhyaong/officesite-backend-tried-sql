
// const environment:any = {}
// Object.entries(require("./env.json")[process.env.env ?? "development"]).map(([key,value])=>{
//     if(value){
//         environment[key] = value;
//     }
// });
// process.env = environment;
process.env = require("./env.json")[process.env.env ?? "development"];
export * from './db.config';