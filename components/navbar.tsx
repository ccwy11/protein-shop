"use client"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

export function Navbar() {
  const { items } = useCart();
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          Protein Shop
        </Link>
        <Link href="/cart">
          <Button variant="ghost" className="relative">
            <ShoppingCart className="mr-2 h-4 w-4" />
            Cart
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {items.length}
              </span>
            )}
          </Button>
        </Link>
      </div>
    </header>
  );
}
