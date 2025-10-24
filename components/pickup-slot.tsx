import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { pickupSlots } from "@/lib/constants";
import { useCart } from "@/hooks/use-cart";

export function PickupSlots() {
  const { cart, setPickupSlot } = useCart();

  return (
    <div className="space-y-2">
      <h3 className="font-semibold">Pickup Time Slot</h3>
      <RadioGroup
        value={cart.pickupSlot || ""}
        onValueChange={setPickupSlot}
        className="grid grid-cols-2 gap-2"
      >
        {pickupSlots.map((slot) => (
          <div key={slot}>
            <RadioGroupItem value={slot} id={slot} className="peer sr-only" />
            <Label
              htmlFor={slot}
              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
            >
              {slot}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
