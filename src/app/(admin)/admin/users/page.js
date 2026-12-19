import Image from "next/image";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"


const users = [
  {
    fullName: "Ahmed Khan",
    email: "ahmed@example.com",
    location: "Karachi, Pakistan",
    event: "Tech Conference 2026",
    profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
  },
  {
    fullName: "Sara Ahmed",
    email: "sara@example.com",
    location: "Lahore, Pakistan",
    event: "Web Development Workshop",
    profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400"
  },
  {
    fullName: "Usman Ali",
    email: "usman@example.com",
    location: "Islamabad, Pakistan",
    event: "AI Innovation Summit",
    profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400"
  },
  {
    fullName: "Ayesha Malik",
    email: "ayesha@example.com",
    location: "Dubai, UAE",
    event: "Design Expo 2026",
    profileImage: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400"
  },
  {
    fullName: "Hamza Siddiqui",
    email: "hamza@example.com",
    location: "London, UK",
    event: "Startup Networking Event",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
  }
];

export default function Users() {
  return (
   <div className="min-h-screen">
    <h1 className="font-bold text-2xl m-4">Users</h1>
    <Table>
      <TableCaption>A list of Users and event</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Profile Image</TableHead>
          <TableHead>Fullname</TableHead>
          <TableHead>Email</TableHead>
          <TableHead className="text-right">location</TableHead>
          <TableHead className="text-right">Event</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user,idx) => (
          <TableRow key={idx}>
            <TableCell className="font-medium">
                <Image src={user.profileImage} height={100} width={100} alt="Image not found"/>
            </TableCell>
            <TableCell>{user.fullName}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell className="text-right">{user.location}</TableCell>
            <TableCell className="text-right">{user.event}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      
    </Table>
   </div>
  );
}
