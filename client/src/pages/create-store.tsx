import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useAuthStore } from "@/lib/auth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Navbar from "@/components/layout/navbar";
import { Store, ArrowLeft } from "lucide-react";

export default function CreateStore() {
  const [, navigate] = useLocation();
  const { user, isAuthenticated } = useAuthStore();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    slug: "",
    whatsappNumber: "",
    address: "",
    city: "",
  });

  if (!isAuthenticated || !user) {
    navigate("/login");
    return null;
  }

  const createStoreMutation = useMutation({
    mutationFn: async (storeData: any) => {
      const response = await apiRequest("POST", "/api/stores", storeData);
      return response.json();
    },
    onSuccess: (store) => {
      toast({
        title: "Store Created Successfully!",
        description: `Your store "${store.name}" has been created.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/users", user.id, "stores"] });
      navigate("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Error Creating Store",
        description: error.message || "Failed to create store. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Auto-generate slug from store name
    if (name === "name") {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setFormData(prev => ({
        ...prev,
        slug
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.slug.trim()) {
      toast({
        title: "Validation Error",
        description: "Store name and slug are required.",
        variant: "destructive",
      });
      return;
    }

    createStoreMutation.mutate({
      ...formData,
      userId: user.id,
      country: "Somaliland",
    });
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/dashboard")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          
          <h1 className="text-3xl font-bold text-neutral-900 flex items-center">
            <Store className="mr-3 h-8 w-8" />
            Create Your Store
          </h1>
          <p className="text-neutral-600 mt-2">
            Set up your online store and start selling to customers in Somaliland and worldwide.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Store Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Store Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="My Amazing Store"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="slug">Store URL (Slug) *</Label>
                  <Input
                    id="slug"
                    name="slug"
                    value={formData.slug}
                    onChange={handleInputChange}
                    placeholder="my-amazing-store"
                    required
                  />
                  <p className="text-xs text-neutral-500">
                    Your store will be available at: yoursite.com/store/{formData.slug || "your-store-name"}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Store Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Tell customers about your store and what you sell..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="whatsappNumber">WhatsApp Number</Label>
                  <Input
                    id="whatsappNumber"
                    name="whatsappNumber"
                    value={formData.whatsappNumber}
                    onChange={handleInputChange}
                    placeholder="+252 61 234 5678"
                  />
                  <p className="text-xs text-neutral-500">
                    Customers can contact you directly via WhatsApp
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Hargeisa"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsappNumber">WhatsApp Number (Lambarka WhatsApp)</Label>
                  <Input
                    id="whatsappNumber"
                    name="whatsappNumber"
                    value={formData.whatsappNumber || ''}
                    onChange={handleInputChange}
                    placeholder="252xxxxxxxx"
                  />
                  <p className="text-sm text-neutral-600">
                    Geli lambarka WhatsApp-ka si macaamiishu kugula xidhiidhi karaan
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Street address or location"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={createStoreMutation.isPending}
                >
                  {createStoreMutation.isPending ? "Creating Store..." : "Create Store"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/dashboard")}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}