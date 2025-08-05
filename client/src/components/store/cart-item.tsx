import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/lib/cart";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "wouter";

interface CartItemProps {
  item: {
    id: string;
    quantity: number;
    product: {
      id: string;
      name: string;
      price: string;
      images?: string[];
      stockQuantity?: number;
    };
  };
}

export default function CartItem({ item }: CartItemProps) {
  const { toast } = useToast();
  const { decrementItemCount } = useCartStore();
  const [localQuantity, setLocalQuantity] = useState(item.quantity);

  const updateQuantityMutation = useMutation({
    mutationFn: async (quantity: number) => {
      const res = await apiRequest("PUT", `/api/cart/${item.id}`, { quantity });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
    onError: (error: any) => {
      setLocalQuantity(item.quantity); // Reset on error
      toast({
        title: "Error",
        description: error.message || "Failed to update quantity",
        variant: "destructive",
      });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("DELETE", `/api/cart/${item.id}`);
      return res;
    },
    onSuccess: () => {
      decrementItemCount();
      toast({
        title: "Item removed",
        description: `${item.product.name} has been removed from your cart.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to remove item",
        variant: "destructive",
      });
    },
  });

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    
    const maxQuantity = item.product.stockQuantity || 999;
    if (newQuantity > maxQuantity) {
      toast({
        title: "Insufficient stock",
        description: `Only ${maxQuantity} items available in stock.`,
        variant: "destructive",
      });
      return;
    }

    setLocalQuantity(newQuantity);
    updateQuantityMutation.mutate(newQuantity);
  };

  const totalPrice = parseFloat(item.product.price) * localQuantity;

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          {/* Product Image */}
          <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
            {item.product.images && item.product.images.length > 0 ? (
              <img
                src={item.product.images[0]}
                alt={item.product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-8 h-8 bg-gray-300 rounded"></div>
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <Link href={`/product/${item.product.id}`}>
              <h3 className="font-semibold text-neutral-900 hover:text-primary transition-colors cursor-pointer truncate">
                {item.product.name}
              </h3>
            </Link>
            <p className="text-sm text-neutral-600 mt-1">
              ${item.product.price} each
            </p>
            {item.product.stockQuantity !== undefined && (
              <p className="text-xs text-neutral-500 mt-1">
                {item.product.stockQuantity} in stock
              </p>
            )}
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(localQuantity - 1)}
              disabled={localQuantity <= 1 || updateQuantityMutation.isPending}
            >
              <Minus className="w-4 h-4" />
            </Button>
            
            <span className="font-medium text-lg w-12 text-center">
              {localQuantity}
            </span>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuantityChange(localQuantity + 1)}
              disabled={
                updateQuantityMutation.isPending ||
                (item.product.stockQuantity !== undefined && localQuantity >= item.product.stockQuantity)
              }
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {/* Price and Remove */}
          <div className="text-right">
            <div className="font-semibold text-lg text-primary">
              ${totalPrice.toFixed(2)}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => removeItemMutation.mutate()}
              disabled={removeItemMutation.isPending}
              className="text-red-500 hover:text-red-700 hover:bg-red-50 mt-2"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              {removeItemMutation.isPending ? "Removing..." : "Remove"}
            </Button>
          </div>
        </div>

        {updateQuantityMutation.isPending && (
          <div className="mt-2 text-xs text-neutral-500">
            Updating quantity...
          </div>
        )}
      </CardContent>
    </Card>
  );
}
