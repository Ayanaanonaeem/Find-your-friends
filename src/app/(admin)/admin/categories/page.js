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

const categories = [
  {
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400",
    title: "Technology",
    description: "Events related to software development, AI, and modern technology.",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400",
    title: "Education",
    description: "Workshops, seminars, and learning opportunities for students.",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400",
    title: "Artificial Intelligence",
    description: "Explore AI, machine learning, and innovative intelligent solutions.",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400",
    title: "Design",
    description: "Creative design events, UI/UX workshops, and visual experiences.",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400",
    title: "Business",
    description: "Networking, entrepreneurship, startups, and business development.",
  },
];

export default function Categories() {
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
          {categories.map((category, idx) => (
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