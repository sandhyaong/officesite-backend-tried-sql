import { NextFunction, Request, Response } from "express";
import { GalleryModel } from "../../models";



const createGallery = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // const gallery: GalleryModel | any = await createGallery(mapObject(req.body), next)
  // if (gallery?.message) res.status(400).json({ message: gallery.message });
  // else if (gallery) res.status(201).json(gallery);
};


const uploadImage = async (req: Request, res: Response, next: NextFunction) => {
  return res.send(mapObject(req.body));
//      const gallery = await addImages(req.body,next)
//   return res.status(200).json(gallery)
};

const mapObject = (gallery: GalleryModel) => {
  const {
    _id,
    title,
    captions,
    description,
    status,
    createdAt,
    updatedAt,
    hashTags,
    category,
    image,
  } = gallery;

  return {
    _id,
    title,
    captions,
    description,
    status,
    createdAt,
    updatedAt,
    hashTags,
    category,
    image,
  };
};

export {
   uploadImage,
   createGallery
  };
 

