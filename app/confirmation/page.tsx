import { Button } from "@/components/ui/button";
import Link from "next/link";
import { mockOrder } from "@/lib/constants";

export default function ConfirmationPage() {
  return (
    <div className="max-w-md mx-auto text-center space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Order Confirmed!</h1>
        <p className="text-muted-foreground">
          Your order #{mockOrder.id} has been placed successfully.
        </p>
      </div>
      <div className="p-4 border rounded-lg bg-muted/50 space-y-4">
        <h3 className="font-semibold">Order Summary</h3>
        <ul className="space-y-2">
          {mockOrder.items.map((item, index) => (
            <li key={index} className="flex justify-between text-sm">
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between font-bold pt-2 border-t">
          <span>Subtotal</span>
          <span>${mockOrder.total.toFixed(2)}</span>
        </div>
        {mockOrder.discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount</span>
            <span>-${mockOrder.discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span>${mockOrder.finalTotal.toFixed(2)}</span>
        </div>
        <p className="text-sm pt-2">
          <strong>Pickup Time:</strong> {mockOrder.pickupSlot}
        </p>
      </div>
      <div className="p-4 border rounded-lg bg-muted/50">
        <h3 className="font-semibold mb-2">Need Help?</h3>
        <p>
          Contact us on WhatsApp:{" "}
          <a
            href="https://wa.me/1234567890"
            className="text-primary hover:underline"
          >
            +123 456 7890
          </a>
        </p>
      </div>
      <Link href="/">
        <Button>Back to Menu</Button>
      </Link>
    </div>
  );
}
