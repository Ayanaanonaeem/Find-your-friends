
import Image from "next/image";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AddSubcategory } from "@/components/AddSubcategory/AddSubcategory";
import { getSubcategories } from "@/actions/subcategories";
import { getCategory } from "@/actions/categories";
import CategoryDropdown from "@/components/CategoryDropdown.js/CategoryDropdown";





export default async function Subcategories() {
  const fetchsubcategories=await  getSubcategories()
  const categories=(await getCategory()).categories
  
  
  return (
    <div className="min-h-screen">
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-2xl m-4">Subcategories</h1>
        <div className="flex">
        <AddSubcategory />
        <CategoryDropdown category={categories}/>
        </div>
      </div>

      <Table>
        <TableCaption>A list of event subcategories</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Thumbnail</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {fetchsubcategories?.subCategories?.map((subcategory, idx) => (
            <TableRow key={idx}>
              <TableCell>
                <Image
                  src={subcategory.thumbnail}
                  height={70}
                  width={70}
                  alt={subcategory?.category?.title}
                  className="rounded-md object-cover"
                />
              </TableCell>

              <TableCell className="font-medium">
                {subcategory.title}
              </TableCell>

             

              <TableCell>{subcategory.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
