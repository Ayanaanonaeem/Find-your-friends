import connectDB from "@/lib/db/connectDB";
import { SubcategoryModal } from "@/lib/models/SubCategory";
import { CategoryModal } from "@/lib/models/Category";

// import { UserModal } from "@/lib/models/User";

export async function GET(request) {
  await connectDB();
  const reqUrl=request.url 
  const {searchParams}=new URL(reqUrl)
  const query={}
  if(searchParams.get("category")){
    query.category=searchParams.get("category")
  }
  
  
  const subCategories = await SubcategoryModal.find(query).populate("category","title");
  return Response.json(
    {
      msg: "SubCategories fetched succesfully",
      subCategories,
    },
    { status: 200 },
  );
}

export async function POST(request) {
  await connectDB();
  const obj = await request.json();
  let newSubCategory = new SubcategoryModal(obj); 
  await newSubCategory.save();
  
  return Response.json(
    {
      msg: "New SubCategory Added succesfully",
      Subcategory: newSubCategory,
    },
    { status: 201 },
  );
}

export async function PUT(request) {}

export async function DELETE(request) {}

// If `OPTIONS` is not defined, Next.js will automatically implement `OPTIONS` and set the appropriate Response `Allow` header depending on the other methods defined in the Route Handler.
