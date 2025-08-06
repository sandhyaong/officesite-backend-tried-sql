import { NextFunction, Request, Response } from "express";
import { CategoryModel } from "../../models";
import {
  addCategory,
  deleteCategory,
  getActiveCategory,
  getAllCategory,
  updateCategory,
} from "./category.service";

const createCategory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const category: any = await addCategory(mapCategory(req.body), next);
  if (category?.message)
    return res
      .status(category.status ?? 400)
      .json({ message: category.message });
  else if (category) {
    return res.status(201).json(mapCategory(category));
  }
};

const getCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const category: any = await getActiveCategory(next);
  if (category?.message)
    return res
      .status(category.status ?? 400)
      .json({ message: category.message });
  else if (category) {
    return res
      .status(200)
      .json(category.map((cat: CategoryModel) => mapCategory(cat)));
  }
};

const getAllCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const category: any = await getAllCategory(next);
  if (category?.message)
    return res
      .status(category.status ?? 400)
      .json({ message: category.message });
  else if (category) {
    return res
      .status(200)
      .json(category.map((cat: CategoryModel) => mapCategory(cat)));
  }
};

const updateCat = async (req: Request, res: Response, next: NextFunction) => {
  const category: any = await updateCategory(mapCategory(req.body), next);
  if (category?.message)
    return res
      .status(category.status ?? 400)
      .json({ message: category.message });
  else if (category) {
    return res
      .status(200)
      .json({
        category: mapCategory(category),
        message: "Category Updated successfully",
      });
  }
};

const deleteCat = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  console.log(id);
  const category: any = await deleteCategory(id, next);
  if (category?.message)
    return res
      .status(category.status ?? 400)
      .json({ message: category.message });
  else if (category) {
    return res.status(200).json({ message: "Deleted Successfully" });
  }
};

export {
  createCategory,
  getCategories,
  getAllCategories,
  updateCat,
  deleteCat,
};

const mapCategory = (category: CategoryModel) => {
  const { name, status, _id } = category;
  return { name, status, _id };
};
