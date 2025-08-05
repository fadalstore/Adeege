import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/auth";
import { Store, Plus, Package, ShoppingCart, TrendingUp } from "lucide-react";
import Navbar from "@/components/layout/navbar";
import StoreStats from "@/components/dashboard/store-stats";
import ProductForm from "@/components/dashboard/product-form";
import BulkProductImporter from "@/components/dashboard/bulk-product-importer";
import type { Store as StoreType } from "@/../../shared/schema";

export default function Dashboard() {
  const [, navigate] = useLocation();
  const { user, isAuthenticated } = useAuthStore();
  const [showProductForm, setShowProductForm] = useState(false);
  const [showBulkImporter, setShowBulkImporter] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  const { data: stores, isLoading } = useQuery<StoreType[]>({
    queryKey: ["/api/users", user?.id, "stores"],
    enabled: !!user?.id,
  });

  if (!isAuthenticated || !user) {
    return null;
  }

  const storesArray = stores || [];
  const hasStores = storesArray.length > 0;

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">
            Welcome back, {user.firstName}!
          </h1>
          <p className="text-neutral-600 mt-2">
            Manage your stores and track your sales performance.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-20 bg-gray-200 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : !hasStores ? (
          <Card className="text-center py-12">
            <CardContent>
              <Store className="mx-auto h-16 w-16 text-neutral-400 mb-4" />
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">
                Create Your First Store
              </h2>
              <p className="text-neutral-600 mb-6 max-w-md mx-auto">
                Start your e-commerce journey by creating your online store. 
                You can sell products to customers in Somaliland and worldwide.
              </p>
              <Button 
                size="lg"
                onClick={() => navigate("/store/create")}
                className="mx-auto"
              >
                <Plus className="mr-2 h-5 w-5" />
                Create Your Store
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            <StoreStats stores={storesArray} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Store className="mr-2 h-5 w-5" />
                    Your Stores
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {storesArray.map((store: any) => (
                      <div
                        key={store.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div>
                          <h3 className="font-semibold">{store.name}</h3>
                          <p className="text-sm text-neutral-600">
                            {store.plan.charAt(0).toUpperCase() + store.plan.slice(1)} Plan
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/store/${store.slug}`)}
                        >
                          View Store
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Package className="mr-2 h-5 w-5" />
                      Quick Actions
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button
                      className="w-full justify-start"
                      variant="outline"
                      onClick={() => setShowProductForm(true)}
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Add New Product
                    </Button>
                    <Button
                      className="w-full justify-start"
                      variant="outline"
                      onClick={() => setShowBulkImporter(true)}
                    >
                      <Package className="mr-2 h-4 w-4" />
                      Import Sample Products
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      View Orders
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {showProductForm && (
              <ProductForm
                storeId={storesArray[0]?.id}
                onClose={() => setShowProductForm(false)}
              />
            )}

            {showBulkImporter && (
              <BulkProductImporter
                storeId={storesArray[0]?.id}
                onClose={() => setShowBulkImporter(false)}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
