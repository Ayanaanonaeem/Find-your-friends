import connectDB from "@/lib/db/connectDB";
import { UserModal } from "@/lib/models/User";

export async function GET(request) {
  await connectDB();
  const users = await UserModal.find();
  return Response.json(
    {
      msg: "User fetched succesfully",
      users,
    },
    { status: 200 },
  );
}

export async function POST(request) {
  await connectDB();
  const obj = await request.json();
  let newUser = new UserModal(obj);
  await newUser.save();
  return Response.json(
    {
      msg: "User Added succesfully",
      user: newUser,
    },
    { status: 201 },
  );
}

export async function PUT(request) {}

export async function DELETE(request) {}

// If `OPTIONS` is not defined, Next.js will automatically implement `OPTIONS` and set the appropriate Response `Allow` header depending on the other methods defined in the Route Handler.
