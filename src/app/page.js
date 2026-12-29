import Image from "next/image";
import { auth, signOut } from "../../auth";
import Link from "next/link";
import { Button } from "@base-ui/react";

export default async function Home() {
  const session= await auth()

  return (
   <div className="min-h-screen">
    <h1 className="font-bold text-2xl p-20">Find your Friend</h1>
    {
      session?
      <form
          action={async () => {
            "use server"
            await signOut("google")

          }}
        >
          <button type="submit">Signout</button>
        </form>
        :
        <Link href={"/signin"}>
        <Button>Sign In</Button>
        </Link>
      }
   </div>
  );
}
