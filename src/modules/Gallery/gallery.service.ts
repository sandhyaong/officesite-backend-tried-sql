import { model } from "mongoose";
import { GalleryModel } from "../../models";
import { NextFunction } from "express";

const Gallery = model<GalleryModel>('gallery')


const createGallery = async(galleryObj: GalleryModel,next: NextFunction)=> {
    try {
        // if(galleryObj.image)
        // galleryObj.image.url = 'http://localhost:3500'+ '/img/gallery/'+ galleryObj.image.name
       const gallery =await new Gallery(galleryObj).save()
       return gallery
    } catch (error: any) {
        if(error.code === 11000) {
            return { message: "duplicate key error" }
        }
        next(error)
    }
}

const getGallery =async (next:NextFunction) => {
    try{
        const gallery = await Gallery.find({status:true});
        if(gallery)
        {return gallery}
        else 
        {
            return {message: "No gallery found", status:404}
        }
    } catch (error){
        next(error);
    }    
}

const getCompleteGallery =async (next:NextFunction) => {
    try{
        const gallery = await Gallery.find().populate('category');
        if(gallery)
        {return gallery}
        else 
        {
            return {message: "No gallery found", status:404}
        }
    } catch (error){
        next(error);
    }    
}

export{
    getGallery,
    getCompleteGallery,
    createGallery
}