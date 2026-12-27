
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

  if(!user) return Response.json({error:true, message:"User not found "},
    {status:403}
  );

  const isPasswordValid= await bcrypt.compare(obj.password, user.password)
   
  if(!isPasswordValid) return Response.json({error:true, message:"Password is incorrect "},
    {status:403}
  );


  // generating token
  
  var token = jwt.sign({ _id: user._id , role:user.role }, process.env.JWT_KEY);
  return Response.json(
    {
      msg: "User Login",
      user: user,
      token,
    },
    { status: 201 },
  );
}



// If `OPTIONS` is not defined, Next.js will automatically implement `OPTIONS` and set the appropriate Response `Allow` header depending on the other methods defined in the Route Handler.
