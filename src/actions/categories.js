"use server"

import { revalidatePath } from "next/cache"

export const addCategory= async (obj) => {
    const added= await fetch(`${process.env.BASE_URL}/api/categories`,{
        method:"POST",
        body:JSON.stringify(obj)
    })
    if(added.ok){
    console.log("Category added succesfully")
        revalidatePath("/admin/categories")
    }

    
}
export const getCategory= async () => {
    let added= await fetch(`${process.env.BASE_URL}/api/categories`)
    added=await added.json()
    console.log("category fetched succesfully");
    return added;

    revalidatePath("/admin/categories")
    
}