import { model, Schema } from "mongoose";
import { CategoryModel, GalleryModel } from "../models";
import { buffer } from "stream/consumers";

//Category scheme *************
const categorySchema = new Schema<CategoryModel>({
  name: {
    type: String,
    required: [true, "Category Name is Required"],
    unique: true,
  },
  status: {
    type: Boolean,
    default: false,
  },
});

// Gallery Schema***********************
const gallerySchema = new Schema<GalleryModel>({
  title: {
    type: String,
    required: [true, "Picture Title is Required"],
  },
  description: {
    type: String,
    required: [true, "Gallery Description is Required"],
  },
  status: { type: Boolean, default: false },
  createdAt: { type: Date, default: new Date },
  updatedAt: { type: Date, default: new Date },
  hashTags: { type: [String], default: [] },
  captions: { type: String },
  image: {
    type: {
      data: Buffer,
      contentType: String,
    },
    required: [true, "Image is Required"],
  },
  category: {
    type: Schema.Types.ObjectId,
    ref: "categories",
    required: [true, "Categories is Required"],
  },
});

model("categories", categorySchema);
model("galleries", gallerySchema)
