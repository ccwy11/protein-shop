"use client";
import { useCart } from "@/hooks/use-cart";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { mockUser } from "@/lib/constants";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(8, "Phone is required"),
  notes: z.string().optional(),
});

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: mockUser.name,
      phone: mockUser.phone,
      notes: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Order submitted:", values);
    alert("Order placed! (Backend integration pending)");
    clearCart();
  }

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
    <div className="max-w-2xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Your name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input placeholder="Your phone" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="notes"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Order Notes</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Any special requests?"
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Order Summary</h3>
            <ul className="space-y-2 mb-4">
              {cart.items.map((item, index) => (
                <li key={index} className="flex justify-between">
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>
                $
                {cart.items
                  .reduce((sum, item) => sum + item.price * item.quantity, 0)
                  .toFixed(2)}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Pickup Slot: {cart.pickupSlot || "Not selected"}
            </p>
          </div>
          <div className="flex justify-between">
            <Link href="/cart">
              <Button variant="outline">Back to Cart</Button>
            </Link>
            <Button type="submit">Place Order</Button>
          </div>
        </form>
      </Form>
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
    </div>
  );
}
