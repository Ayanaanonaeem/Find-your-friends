"use client"

import * as React from "react"
import { cn } from "cn"
import { toast } from "sonner"
// import { useMediaQuery } from "@/hooks/use-media-query"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {uploadImage} from "../../actions/upload"
import { addCategory } from "@/actions/categories"

export function AddCategory() {
  const [open, setOpen] = React.useState(false)
  const isDesktop = true

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline">Add Category</Button>} />
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Category</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <ProfileForm />
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger render={<Button variant="outline">Edit Profile</Button>} />
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>Edit profile</DrawerTitle>
          <DrawerDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </DrawerDescription>
        </DrawerHeader>
        <ProfileForm className="p-4" />
      </DrawerContent>
    </Drawer>
  )
}

  function  ProfileForm({ className }) {
    const formRef=React.useRef();
   
  const handleAddCategory= async (formData)=>{
    const file= formData.get("thumbnail")
    const uploadLink= await uploadImage(formData)
    console.log("uploadLink==>", uploadLink)

    const obj ={
      title:formData.get("title"),
      description:formData.get("description"),
      thumbnail:uploadLink,
    }
    await addCategory(obj)
    toast("Category added succesfully")
    formRef?.current?.reset()
    
  }
  return (
    <form
    ref={formRef}
    action={handleAddCategory}
     className={cn("grid items-start gap-6", className)}>
      <div className="grid gap-3">
        <Label htmlFor="title">Title</Label>
        <Input required name="title" type="title" id="title" placeholder="sports" />
      </div>
      <div className="grid gap-3">
        <Label htmlFor="description">Description</Label>
        <Input required name="description" id="description" placeholder="about category" />
      </div>
      <div className="grid gap-3">
        <Label htmlFor="thumbnail">Thumbnail</Label>
        <Input required name="thumbnail" type="file" id="thumbnail"  />
      </div>
      <Button type="submit">Save changes</Button>
    </form>
  )
}
