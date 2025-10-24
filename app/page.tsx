import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";

import { MenuItem } from "@/components/menu-item";
import { Countdown } from "@/components/countdown";
import { menuItems } from "@/lib/constants";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Protein Shop | Pre-Cooked Meals",
  description: "Order pre-cooked beef and chicken for pickup.",
};


export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Pre-Cooked Meals</h1>
        <p className="text-muted-foreground">
          Order by <Countdown targetDate="2025-10-23T11:30:00" /> for same-day pickup.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}



