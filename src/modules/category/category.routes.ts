import { Router } from "express";
import { verifyJWT } from "../../helpers";
import { createCategory,getCategories,getAllCategories, updateCat, deleteCat } from "./category.controller";

export const categoryRoutes = Router()

categoryRoutes.get('/categories', getCategories )
categoryRoutes.get('/allCategories', getAllCategories )
categoryRoutes.post('/category', verifyJWT, createCategory )
categoryRoutes.put('/updateCategories',verifyJWT,updateCat)
categoryRoutes.delete('/deleteCategories/:id',verifyJWT,deleteCat)