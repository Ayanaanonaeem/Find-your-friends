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
import { AddCategory } from "@/components/AddCategory/AddCategory";
import { getCategory } from "@/actions/categories";



export default async function Categories() {
  const categories= await getCategory()
  
  return (
    <div className="min-h-screen">
        <div className="flex justify-between">
      <h1 className="font-bold text-2xl m-4">Categories</h1>
    <AddCategory/>

        </div>

      <Table>
        <TableCaption>A list of event categories</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Thumbnail</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {categories?.categories?.map((category, idx) => (
            <TableRow key={idx}>
              <TableCell>
                <Image
                  src={category.thumbnail}
                  height={70}
                  width={70}
                  alt={category.title}
                  className="rounded-md object-cover"
                />
              </TableCell>

              <TableCell className="font-medium">
                {category.title}
              </TableCell>

              <TableCell>{category.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}