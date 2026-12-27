import connectDB from "@/lib/db/connectDB";
import { UserModal } from "@/lib/models/User";
import  bcrypt   from "bcrypt"
import jwt from "jsonwebtoken"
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
  //user exist or not 
  const user= await UserModal.findOne({email:obj.email})

  if(user) return Response.json({error:true, message:"User already exist "},
    {status:403}
  );
   
  // hashed password
  const saltRounds = 10;
  const hashedPassword=await bcrypt.hash(obj.password, saltRounds)
  obj.password=hashedPassword;
  
    let newUser = new UserModal(obj);
    await newUser.save();
  

  // generating token
  
  var token = jwt.sign({ _id: newUser._id , role:newUser.role }, process.env.JWT_KEY);
  return Response.json(
    {
      msg: "User Added succesfully",
      user: newUser,
      token,
    },
    { status: 201 },
  );
}

export async function PUT(request) {}

export async function DELETE(request) {}

// If `OPTIONS` is not defined, Next.js will automatically implement `OPTIONS` and set the appropriate Response `Allow` header depending on the other methods defined in the Route Handler.
