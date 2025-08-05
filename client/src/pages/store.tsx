import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProductCard from "@/components/store/product-card";
import WhatsAppOrderGuide from "@/components/store/whatsapp-order-guide";
import { ShoppingCart, Phone, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { Store, Product } from "@/../../shared/schema";

export default function Store() {
  const { slug } = useParams();

  const { data: store, isLoading: storeLoading } = useQuery<Store>({
    queryKey: ["/api/stores", slug],
    enabled: !!slug,
  });

  const { data: products, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/stores", store?.id, "products"],
    enabled: !!store?.id,
  });

  if (storeLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <Card className="max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <h1 className="text-2xl font-bold text-neutral-900 mb-2">Store Not Found</h1>
            <p className="text-neutral-600">
              The store you're looking for doesn't exist or has been moved.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleWhatsAppOrder = () => {
    if (store.whatsappNumber) {
      const message = encodeURIComponent(
        `Salaam! Waxaan doonayaa inaan order ka sameeyo dukaanka *${store.name}*\n\n` +
        `Fadlan ii soo dir liiska products-ka ama ii sheeg waxa aad hayso.\n\n` +
        `Mahadsanid! 🛒`
      );
      window.open(`https://wa.me/${store.whatsappNumber}?text=${message}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Store Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {store.logo && (
              <img
                src={store.logo}
                alt={store.name}
                className="w-20 h-20 rounded-lg object-cover"
              />
            )}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                {store.name}
              </h1>
              {store.description && (
                <p className="text-neutral-600 mb-4">{store.description}</p>
              )}
              <div className="flex flex-wrap items-center gap-4">
                <Badge variant="secondary">{store.plan} Plan</Badge>
                {store.city && (
                  <div className="flex items-center text-sm text-neutral-600">
                    <MapPin className="w-4 h-4 mr-1" />
                    {store.city}, {store.country}
                  </div>
                )}
                {store.whatsappNumber && (
                  <Button
                    size="sm"
                    className="bg-green-500 hover:bg-green-600"
                    onClick={handleWhatsAppOrder}
                  >
                    <FaWhatsapp className="w-4 h-4 mr-2" />
                    WhatsApp-ka ku order garee
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Store Cover Image */}
      {store.coverImage && (
        <div className="h-64 bg-gray-200">
          <img
            src={store.coverImage}
            alt={`${store.name} cover`}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* WhatsApp Order Guide */}
        {store.whatsappNumber && (
          <WhatsAppOrderGuide 
            storeName={store.name}
            whatsappNumber={store.whatsappNumber}
          />
        )}

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-neutral-900">Products-yada</h2>
          <Button variant="outline" size="sm" onClick={() => window.open('/cart', '_blank')}>
            <ShoppingCart className="w-4 h-4 mr-2" />
            Cart-ka eeg
          </Button>
        </div>

        {productsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="aspect-square bg-gray-200 rounded-t-lg"></div>
                <CardContent className="p-4">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product: any) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                storeSlug={slug}
                storeName={store.name}
                whatsappNumber={store.whatsappNumber}
              />
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <CardContent>
              <ShoppingCart className="mx-auto h-16 w-16 text-neutral-400 mb-4" />
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                Weli ma jiraan products
              </h3>
              <p className="text-neutral-600 mb-4">
                Dukaankan weli ma darin products. Dashboard-ka u tag si aad products ugu darto.
              </p>
              <Button 
                onClick={() => window.open('/dashboard', '_blank')}
                className="mt-2"
              >
                Dashboard-ka u tag
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
