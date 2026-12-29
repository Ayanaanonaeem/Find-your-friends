  import connectDB from "@/lib/db/connectDB";
  import { UserModal } from "@/lib/models/User";
  import NextAuth from "next-auth";
  import Google from "next-auth/providers/google";

  const handleUser = async (profile) => {
    await connectDB();
    const user = await UserModal.findOne({ email: profile.email });
    if (user) return user;
    let newUser = new UserModal({
      fullname: profile.name,
      email: profile.email,
      profileImg: profile.picture,
    });
    newUser = await newUser.save();
    return newUser;
  };

  export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [Google],
    callbacks: {
      async signIn({ account, profile }) {
      

        const user = await handleUser(profile);
        return {...profile, role:user.role}
      
        
      },
      async jwt({ token, user }) {
        const userfromDB= await handleUser(token);

        console.log(userfromDB) // yhn tk id sahi arahi hai lkn niche console jb kraya hai token ko whn change horahi hai 
        
        if (user) { // User is available during sign-in
          token._id = userfromDB._id.toString()
          token.role=userfromDB.role
        }
        return token
      },
      session({ session, token }) {
        console.log(token)
        session.user.id = token.id
        session.user._id = token._id
        session.user.role = token.role
        return session
      },
    },
  });
