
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


const subcategories = [
  {
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400",
    title: "Web Development",
    category: "Technology",
    description: "Frontend, backend, and full-stack web development events.",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400",
    title: "Mobile App Development",
    category: "Technology",
    description: "Mobile application development, Android, and iOS workshops.",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400",
    title: "Online Learning",
    category: "Education",
    description: "Online courses, educational sessions, and learning programs.",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=400",
    title: "Machine Learning",
    category: "Artificial Intelligence",
    description: "Machine learning concepts, models, and practical applications.",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
    title: "UI/UX Design",
    category: "Design",
    description: "User interface, user experience, and creative design workshops.",
  },
 
];


export default function Subcategories() {
  return (
    <div className="min-h-screen">
      <div className="flex justify-between items-center">
        <h1 className="font-bold text-2xl m-4">Subcategories</h1>
        <AddSubcategory />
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
          {subcategories.map((subcategory, idx) => (
            <TableRow key={idx}>
              <TableCell>
                <Image
                  src={subcategory.thumbnail}
                  height={70}
                  width={70}
                  alt={subcategory.title}
                  className="rounded-md object-cover"
                />
              </TableCell>

              <TableCell className="font-medium">
                {subcategory.title}
              </TableCell>

              <TableCell>{subcategory.category}</TableCell>

              <TableCell>{subcategory.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
