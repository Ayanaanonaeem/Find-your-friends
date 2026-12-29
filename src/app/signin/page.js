
import { redirect } from "next/navigation"
import { auth, signIn,signOut } from "../../../auth"
 
export default async  function SignIn() {
    const session = await auth()
    if(session){
        if(session.user.role=="user") redirect("/")
        if(session.user.role=="admin") redirect("/admin/dashboard")
    }
  return (
    <>
    <form
      action={async () => {
        "use server"
        await signIn("google")
      }}
    >
      <button type="submit">Signin with Google</button>
    </form>
    <form
      action={async () => {
        "use server"
        await signOut("google")
      }}
    >
      <button type="submit">Signout</button>
    </form>
    </>
  )
} 