import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/lib/cart";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Navbar from "@/components/layout/navbar";
import { CreditCard, Smartphone, Wallet, DollarSign } from "lucide-react";
import { FaStripe, FaPaypal } from "react-icons/fa";

const PAYMENT_METHODS = [
  {
    id: "evc_plus",
    name: "EVC Plus",
    icon: Smartphone,
    description: "Pay with Telesom EVC Plus",
  },
  {
    id: "edahab",
    name: "Edahab",
    icon: Wallet,
    description: "Pay with Edahab mobile money",
  },
  {
    id: "golis",
    name: "Golis Saad",
    icon: CreditCard,
    description: "Pay with Golis Saad banking",
  },
  {
    id: "stripe",
    name: "Stripe",
    icon: FaStripe,
    description: "Pay with credit/debit card",
  },
  {
    id: "paypal",
    name: "PayPal",
    icon: FaPaypal,
    description: "Pay with PayPal",
  },
  {
    id: "cash_on_delivery",
    name: "Cash on Delivery",
    icon: DollarSign,
    description: "Pay when you receive your order",
  },
];

export default function Checkout() {
  const [, navigate] = useLocation();
  const { sessionId, setItemCount } = useCartStore();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    customerAddress: "",
    paymentMethod: "",
    notes: "",
  });

  const { data: cartItems, isLoading } = useQuery({
    queryKey: ["/api/cart", sessionId],
    enabled: !!sessionId,
  });

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const res = await apiRequest("POST", "/api/orders", orderData);
      return res.json();
    },
    onSuccess: async (order) => {
      // Simulate payment processing
      try {
        const paymentRes = await apiRequest("POST", "/api/payments/process", {
          paymentMethod: formData.paymentMethod,
          amount: total,
          orderId: order.id,
        });
        const paymentData = await paymentRes.json();
        
        if (paymentData.success) {
          setItemCount(0);
          toast({
            title: "Order placed successfully!",
            description: `Your order #${order.orderNumber} has been confirmed.`,
          });
          navigate("/dashboard");
        } else {
          throw new Error(paymentData.message);
        }
      } catch (error: any) {
        toast({
          title: "Payment failed",
          description: error.message || "Please try again or use a different payment method.",
          variant: "destructive",
        });
      }
      
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to place order",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cartItems || cartItems.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add some items to your cart before checkout.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.paymentMethod) {
      toast({
        title: "Payment method required",
        description: "Please select a payment method.",
        variant: "destructive",
      });
      return;
    }

    const orderData = {
      ...formData,
      totalAmount: total.toString(),
      storeId: cartItems[0]?.product?.storeId,
      items: JSON.stringify(cartItems.map((item: any) => ({
        productId: item.productId,
        productName: item.product?.name,
        quantity: item.quantity,
        price: item.product?.price,
      }))),
      sessionId,
    };

    createOrderMutation.mutate(orderData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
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

  if (!hasItems) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Checkout</h1>
          <p className="text-neutral-600 mt-2">Complete your order details below.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Customer Information */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="customerName">Full Name *</Label>
                    <Input
                      id="customerName"
                      name="customerName"
                      required
                      value={formData.customerName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="customerPhone">Phone Number *</Label>
                    <Input
                      id="customerPhone"
                      name="customerPhone"
                      type="tel"
                      required
                      value={formData.customerPhone}
                      onChange={handleInputChange}
                      placeholder="+252 xxx xxx xxx"
                    />
                  </div>

                  <div>
                    <Label htmlFor="customerEmail">Email (Optional)</Label>
                    <Input
                      id="customerEmail"
                      name="customerEmail"
                      type="email"
                      value={formData.customerEmail}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="customerAddress">Delivery Address</Label>
                    <Textarea
                      id="customerAddress"
                      name="customerAddress"
                      value={formData.customerAddress}
                      onChange={handleInputChange}
                      placeholder="Enter your complete address"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="notes">Order Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Special instructions for your order"
                      rows={2}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-3">
                    {PAYMENT_METHODS.map((method) => {
                      const Icon = method.icon;
                      return (
                        <label
                          key={method.id}
                          className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                            formData.paymentMethod === method.id
                              ? "border-primary bg-primary/5"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={formData.paymentMethod === method.id}
                            onChange={(e) =>
                              setFormData(prev => ({ ...prev, paymentMethod: e.target.value }))
                            }
                            className="sr-only"
                          />
                          <Icon className="w-6 h-6 mr-3 text-gray-600" />
                          <div>
                            <div className="font-medium">{method.name}</div>
                            <div className="text-sm text-gray-600">{method.description}</div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {cartItems.map((item: any) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div className="flex-1">
                        <div className="font-medium">{item.product?.name}</div>
                        <div className="text-sm text-gray-600">Qty: {item.quantity}</div>
                      </div>
                      <div className="font-medium">
                        ${(parseFloat(item.product?.price || 0) * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                  
                  <hr />
                  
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
                  
                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={createOrderMutation.isPending}
                  >
                    {createOrderMutation.isPending
                      ? "Processing..."
                      : `Place Order - $${total.toFixed(2)}`
                    }
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
