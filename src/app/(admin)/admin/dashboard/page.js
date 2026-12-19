import Image from "next/image";

import AnalyticsChart from "@/components/BarChart/BarChart";

export default function Dashboard() {
  return (
   <div className="min-h-screen">
    <h1 className="font-bold text-2xl m-4">Dashboard</h1>
    <AnalyticsChart/>
   </div>
  );
}
