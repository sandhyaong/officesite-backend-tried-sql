import multer, {diskStorage} from "multer";
import { extname } from "path";


const storage = multer.diskStorage({
        destination : (req, file, cb)=>{
            cb(null, "gallery");
        },
        filename : (req, file, cb)=>{
            console.log(file);
            if(file.mimetype.startsWith('image')){
                let image:any = Date.now() + extname(file.originalname)
                req.body.image = {
                    name: image
                  }
            cb(null,image
                // file.originalname.split('.')[0]+"-"+Date.now()+ extname(file.originalname)
                );
            }else {
            cb({"message":"Type not match", "name":"CastError"}, '');
            }
        }
            });
        
    
    export const upload = multer({storage:storage});
    