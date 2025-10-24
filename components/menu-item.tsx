"use client"

import { Button } from "@/components/ui/button";
import { MenuItemType } from "@/lib/constants";
import { useCart } from "@/hooks/use-cart";

export function MenuItem({ item }: { item: MenuItemType }) {
  const { addToCart } = useCart();

  // Map item IDs to their Unsplash image URLs
  const imageUrls: Record<string, string> = {
    "1": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=600&h=400&fit=crop",
    "2": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=600&h=400&fit=crop",
    "3": "https://images.unsplash.com/photo-1603133991572-bc9b94b9b8c8?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=600&h=400&fit=crop",
    "4": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=600&h=400&fit=crop",
    "5": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=600&h=400&fit=crop",
  };

  return (
    <div className="border rounded-lg p-4 space-y-2 hover:shadow-lg transition-shadow">
      <img
        src={imageUrls[item.id]}
        alt={item.name}
        className="w-full h-48 object-cover rounded"
        width={600}
        height={400}
      />
      <h3 className="font-semibold text-lg">{item.name}</h3>
      <p className="text-sm text-muted-foreground">{item.description}</p>
      <div className="flex justify-between items-center">
        <div>
          <p className="font-bold">${item.price.toFixed(2)}</p>
          {item.calories && (
            <p className="text-xs text-muted-foreground">
              {item.calories} cal | {item.protein}g protein
            </p>
          )}
        </div>
        <Button onClick={() => addToCart(item)} className="text-sm">
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
