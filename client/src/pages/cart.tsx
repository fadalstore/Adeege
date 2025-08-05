import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/lib/cart";
import { apiRequest, queryClient } from "@/lib/queryClient";
import CartItem from "@/components/store/cart-item";
import Navbar from "@/components/layout/navbar";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import type { CartItem as CartItemType } from "@/../../shared/schema";

export default function Cart() {
  const { sessionId } = useCartStore();
  const { toast } = useToast();

  const { data: cartItems, isLoading } = useQuery<CartItemType[]>({
    queryKey: ["/api/cart", sessionId],
    enabled: !!sessionId,
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => {
      // Clear each item individually since we don't have a clear endpoint
      if (cartItems) {
        await Promise.all(
          cartItems.map((item: any) =>
            apiRequest("DELETE", `/api/cart/${item.id}`)
          )
        );
      }
    },
    onSuccess: () => {
      toast({
        title: "Cart cleared",
        description: "All items have been removed from your cart.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-4">
            {[...Array(3)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="h-20 bg-gray-200 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const hasItems = cartItems && cartItems.length > 0;
  const total = hasItems
    ? cartItems.reduce((sum: number, item: any) => {
        return sum + (parseFloat(item.product?.price || 0) * item.quantity);
      }, 0)
    : 0;

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Shopping Cart</h1>
          <p className="text-neutral-600 mt-2">
            {hasItems
              ? `${cartItems.length} item${cartItems.length > 1 ? 's' : ''} in your cart`
              : "Your cart is empty"
            }
          </p>
        </div>

        {hasItems ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item: any) => (
                <CartItem key={item.id} item={item} />
              ))}
              
              <div className="flex justify-end">
                <Button
                  variant="outline"
                  onClick={() => clearCartMutation.mutate()}
                  disabled={clearCartMutation.isPending}
                >
                  {clearCartMutation.isPending ? "Clearing..." : "Clear Cart"}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <hr />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  
                  <Link href="/checkout">
                    <Button className="w-full" size="lg">
                      Proceed to Checkout
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <Card className="text-center py-12">
            <CardContent>
              <ShoppingCart className="mx-auto h-16 w-16 text-neutral-400 mb-4" />
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                Your cart is empty
              </h3>
              <p className="text-neutral-600 mb-6">
                Add some products to get started with your order.
              </p>
              <Link href="/">
                <Button>
                  Continue Shopping
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
