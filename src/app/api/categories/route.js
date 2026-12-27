import connectDB from "@/lib/db/connectDB";
import { CategoryModal } from "@/lib/models/Category";
// import { UserModal } from "@/lib/models/User";

export async function GET(request) {
  await connectDB();
  const categories = await CategoryModal.find();
  return Response.json(
    {
      msg: "Category fetched succesfully",
      categories,
    },
    { status: 200 },
  );
}

export async function POST(request) {
  await connectDB();
  const obj = await request.json();
  let newCategory = new CategoryModal(obj);
  await newCategory.save();
  
  return Response.json(
    {
      msg: "New Category Added succesfully",
      category: newCategory,
    },
    { status: 201 },
  );
}

export async function PUT(request) {}

export async function DELETE(request) {}

// If `OPTIONS` is not defined, Next.js will automatically implement `OPTIONS` and set the appropriate Response `Allow` header depending on the other methods defined in the Route Handler.
