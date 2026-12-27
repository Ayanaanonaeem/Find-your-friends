import mongoose from "mongoose";
const { Schema } = mongoose;

const subCategorySchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  thumbnail: { type: String, required: true },
  category: { type: mongoose.Types.ObjectId, ref: "Categories" , required:true },
});

export const SubcategoryModal =mongoose.models.Subcategories || mongoose.model(
  "Subcategories",
  subCategorySchema,
);
