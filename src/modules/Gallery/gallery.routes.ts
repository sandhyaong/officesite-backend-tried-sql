import { Router } from "express";
import { createGallery, uploadImage } from "./gallery.controller";
import { upload } from "../../helpers/uploadImage.helper";


export const galleryRoutes = Router()
// galleryRoutes.get('/',upload.single('image'),uploadImage);
galleryRoutes.post('/',upload.single('image'),uploadImage);
galleryRoutes.post('/addGallery',createGallery)
// galleryRoutes.post('/',upload.single('image'),uploadImage);