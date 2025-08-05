import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Package, ShoppingCart, DollarSign } from "lucide-react";
import type { Store } from "@shared/schema";

interface StoreStatsProps {
  stores: Store[];
}

export default function StoreStats({ stores }: StoreStatsProps) {
  // Get products for all stores
  const storeIds = stores.map(store => store.id);
  
  const { data: allProducts } = useQuery({
    queryKey: ["/api/products/all", storeIds],
    enabled: storeIds.length > 0,
    queryFn: async () => {
      // Fetch products for each store
      const productPromises = storeIds.map(async (storeId) => {
        const res = await fetch(`/api/stores/${storeId}/products`);
        if (!res.ok) return [];
        return res.json();
      });
      
      const results = await Promise.all(productPromises);
      return results.flat();
    },
  });

  const { data: allOrders } = useQuery({
    queryKey: ["/api/orders/all", storeIds],
    enabled: storeIds.length > 0,
    queryFn: async () => {
      // Fetch orders for each store
      const orderPromises = storeIds.map(async (storeId) => {
        const res = await fetch(`/api/stores/${storeId}/orders`);
        if (!res.ok) return [];
        return res.json();
      });
      
      const results = await Promise.all(orderPromises);
      return results.flat();
    },
  });

  // Calculate statistics
  const totalProducts = allProducts?.length || 0;
  const totalOrders = allOrders?.length || 0;
  const totalRevenue = allOrders?.reduce((sum: number, order: any) => {
    return sum + parseFloat(order.totalAmount || 0);
  }, 0) || 0;

  // Calculate recent activity (orders in last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const recentOrders = allOrders?.filter((order: any) => {
    return new Date(order.createdAt) >= thirtyDaysAgo;
  }) || [];

  const stats = [
    {
      title: "Total Stores",
      value: stores.length,
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      description: `${stores.filter(store => store.isActive).length} active`,
    },
    {
      title: "Total Products",
      value: totalProducts,
      icon: Package,
      color: "text-green-600",
      bgColor: "bg-green-100",
      description: "Across all stores",
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: ShoppingCart,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      description: `${recentOrders.length} this month`,
    },
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
      description: "All time earnings",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-2 rounded-lg ${stat.bgColor} ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-sm font-medium text-neutral-600">
                    {stat.title}
                  </h3>
                  <p className="text-2xl font-bold text-neutral-900">
                    {stat.value}
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    {stat.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
