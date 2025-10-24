"use client";
import { useCart } from "@/hooks/use-cart";
import { PickupSlots } from "@/components/pickup-slot";
import { CartSummary } from "@/components/cart-summary";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CartPage() {
  const { cart, clearCart } = useCart();

  if (cart.items.length === 0) {
    return (
      <div className="text-center space-y-4">
        <p>Your cart is empty.</p>
        <Link href="/" className="text-primary">
          Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Your Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item, index) => (
            <div key={index} className="border p-4 rounded-lg">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-muted-foreground">
                ${item.price} x {item.quantity}
              </p>
              <p className="text-sm">Note: {item.note || "None"}</p>
            </div>
          ))}
          <PickupSlots />
        </div>
        <div className="space-y-4">
          <CartSummary />
          <div className="flex gap-2">
            <Button variant="outline" onClick={clearCart}>
              Clear Cart
            </Button>
            <Link href="/checkout">
              <Button className="w-full">Proceed to Checkout</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
