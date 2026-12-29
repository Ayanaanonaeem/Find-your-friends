import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { auth } from "../../../../auth"
import Link from "next/link";
import { redirect } from "next/navigation";

const layout = async  ({ children }) => {

    const session = await auth()
   
  if(!session) redirect("/signin")
  return (
    <>
      <html>
        <body>
          <Tabs defaultValue="account" className="w-full">
            <TabsList className="w-full border flex gap-3">
              <Link href={"/admin/dashboard"}><TabsTrigger value="Dashboard">Dashboard</TabsTrigger></Link>
              <Link href={"/admin/categories"}><TabsTrigger value="Category">Categories</TabsTrigger></Link>
              <Link href={"/admin/subcategories"}> <TabsTrigger value="Subcategory">Subcategories</TabsTrigger></Link>
               <Link href={"/admin/users"}><TabsTrigger value="Users">Users</TabsTrigger></Link>
               <Link href={"/admin/events"}><TabsTrigger value="Events">Events</TabsTrigger></Link>
            </TabsList>
            <TabsContent value="Dashboard">
              {children}
            </TabsContent>
            <TabsContent value="Category">
              {children}
            </TabsContent>
            <TabsContent value="Subcategory">
              {children}
            </TabsContent>
            <TabsContent value="Users">
              {children}
            </TabsContent>
            <TabsContent value="Events">
              {children}
            </TabsContent>
          </Tabs>
        </body>
      </html>
    </>
  );
};

export default layout;
