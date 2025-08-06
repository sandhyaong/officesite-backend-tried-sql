import { NextFunction } from "express";
import { model } from "mongoose";
import { CategoryModel } from "../../models";


const Category = model<CategoryModel>('categories');

const addCategory =  async ( category: CategoryModel, next: NextFunction )=> {
    try {
        const categoryObj = await new Category(category).save()
        return categoryObj
    } catch (error: any) {
        if(error.code === 11000) {
            return {message: `A category with name ${category.name} already exist`, status: 400}
        }
        next(error)
    }
}
const getAllCategory =  async ( next: NextFunction )=> {
    try {
        const categoryObj = await Category.find()
        return categoryObj
        } catch (error) {
        next(error)
    }
}
const getActiveCategory =  async ( next: NextFunction )=> {
    try {
        const categoryObj = await Category.find({ 
            status: true
        })
        // .where('status').equals(true)
        return categoryObj
        } catch (error) {
        next(error)
    }
}
const updateCategory = async ( category: CategoryModel, next: NextFunction )=> {
   
    try {
        if(category._id){

            const categoryObj = await Category.findByIdAndUpdate(category._id,category, { "new": true} )
         
            if(categoryObj){
                return {Data:categoryObj,message: `A category with name ${category.name} Updated`, status: 200}

            }
            return {message:"id not found"} 
        }
        else{
            return {message:"id is required"}
        }
    } catch (error) {
        next(error)
    }
}

const deleteCategory = async ( id: string, next: NextFunction )=> {
    try {
            const categoryObj = await Category.findByIdAndDelete(id)
         
            if(categoryObj){
                return categoryObj

            } else{
            return {message:"category not found", status:404} 
            }
        }
        catch (error) {
        next(error)
    }
}

export {
    addCategory,
    getActiveCategory,
    getAllCategory,
    updateCategory,
    deleteCategory
}