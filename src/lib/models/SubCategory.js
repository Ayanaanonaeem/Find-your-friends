import mongoose from 'mongoose';
const { Schema } = mongoose;

const subCategorySchema=new Schema({
   title:String,
   description:String,
   thumbnail:String,
   category:{type:mongoose.Types.ObjectId, ref:"Categories"}
})

export const SubcategoryModal= mongoose.model('Subcategories', subCategorySchema);