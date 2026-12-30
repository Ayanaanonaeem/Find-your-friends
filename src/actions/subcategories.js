"use server"

import { revalidatePath } from "next/cache"

export const addSubcategories= async (obj) => {
    const added= await fetch(`${process.env.BASE_URL}/api/categories`,{
        method:"POST",
        body:JSON.stringify(obj)
    })
    if(added.ok){
    console.log("Category added succesfully")
        revalidatePath("/admin/categories")
    }

    
}
export const getSubcategories = async (category) => {
    let url = `${process.env.BASE_URL}/api/subcategories`;

    if (category) {
        url += `?category=${encodeURIComponent(category)}`;
    }

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.msg || "Failed to fetch subcategories");
    }

    return data;
};