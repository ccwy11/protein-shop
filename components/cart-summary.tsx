"use client"

import { useCart } from "@/hooks/use-cart";

export function CartSummary() {
  const { cart } = useCart();
  const subtotal = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = cart.items.length >= 5 ? subtotal * 0.2 : 0;
  const total = subtotal - discount;

  return (
    <div className="border rounded-lg p-4 space-y-2">
      <div className="flex justify-between">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      {discount > 0 && (
        <div className="flex justify-between text-green-600">
          <span>Discount (20%)</span>
          <span>-${discount.toFixed(2)}</span>
        </div>
      )}
      <div className="flex justify-between font-bold">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
      {cart.items.length >= 5 && (
        <p className="text-sm text-green-600">20% discount applied!</p>
      )}
    </div>
  );
}
