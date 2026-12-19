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

const events = [
  {
    eventName: "Tech Conference 2026",
    organizer: "Ahmed Khan",
    email: "ahmed@example.com",
    location: "Karachi, Pakistan",
    eventImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400",
  },
  {
    eventName: "Web Development Workshop",
    organizer: "Sara Ahmed",
    email: "sara@example.com",
    location: "Lahore, Pakistan",
    eventImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400",
  },
  {
    eventName: "AI Innovation Summit",
    organizer: "Usman Ali",
    email: "usman@example.com",
    location: "Islamabad, Pakistan",
    eventImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400",
  },
  {
    eventName: "Design Expo 2026",
    organizer: "Ayesha Malik",
    email: "ayesha@example.com",
    location: "Dubai, UAE",
    eventImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400",
  },
  {
    eventName: "Startup Networking Event",
    organizer: "Hamza Siddiqui",
    email: "hamza@example.com",
    location: "London, UK",
    eventImage: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400",
  },
];

export default function Events() {
  return (
    <div className="min-h-screen">
      <h1 className="font-bold text-2xl m-4">Events</h1>

      <Table>
        <TableCaption>A list of events and organizers</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Event Image</TableHead>
            <TableHead>Event Name</TableHead>
            <TableHead>Organizer</TableHead>
            <TableHead>Email</TableHead>
            <TableHead className="text-right">Location</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {events.map((event, idx) => (
            <TableRow key={idx}>
              <TableCell>
                <Image
                  src={event.eventImage}
                  height={100}
                  width={100}
                  alt={event.eventName}
                  className="rounded-md object-cover"
                />
              </TableCell>

              <TableCell className="font-medium">
                {event.eventName}
              </TableCell>

              <TableCell>{event.organizer}</TableCell>

              <TableCell>{event.email}</TableCell>

              <TableCell className="text-right">
                {event.location}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}