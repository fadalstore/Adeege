import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/lib/cart";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { ShoppingCart, Eye } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Link } from "wouter";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  storeSlug?: string;
  storeName?: string;
  whatsappNumber?: string;
}

export default function ProductCard({ product, storeSlug, storeName, whatsappNumber }: ProductCardProps) {
  const { toast } = useToast();
  const { sessionId, incrementItemCount } = useCartStore();

  const addToCartMutation = useMutation({
    mutationFn: async (data: { productId: string; quantity: number; sessionId: string }) => {
      const res = await apiRequest("POST", "/api/cart", data);
      return res.json();
    },
    onSuccess: () => {
      incrementItemCount();
      toast({
        title: "Added to cart",
        description: `${product.name} has been added to your cart.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add to cart",
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCartMutation.mutate({
      productId: product.id,
      quantity: 1,
      sessionId,
    });
  };

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!whatsappNumber) return;
    
    const productDetails = `🛒 *Order Request - ${storeName || 'Store'}*\n\n` +
      `📦 *Product:* ${product.name}\n` +
      `💰 *Price:* $${product.price}\n` +
      `${product.description ? `📝 *Description:* ${product.description}\n` : ''}` +
      `${product.category ? `🏷️ *Category:* ${product.category}\n` : ''}\n` +
      `---\n\n` +
      `Salaam! Waxaan doonayaa inaan order ka sameeyo product-kan kor ku xusan.\n\n` +
      `Fadlan ii sheeg:\n` +
      `✅ Ma jira stock-ka?\n` +
      `✅ Goorma ayaan heli karaa?\n` +
      `✅ Sida lacag bixinta ah?\n` +
      `✅ Delivery/pickup option-ka?\n\n` +
      `Mahadsanid! 🙏`;

    const encodedMessage = encodeURIComponent(productDetails);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  const isOutOfStock = product.stockQuantity !== undefined && product.stockQuantity !== null && product.stockQuantity <= 0;
  const hasDiscount = product.compareAtPrice && parseFloat(product.compareAtPrice) > parseFloat(product.price);
  const discountPercentage = hasDiscount 
    ? Math.round(((parseFloat(product.compareAtPrice!) - parseFloat(product.price)) / parseFloat(product.compareAtPrice!)) * 100)
    : 0;

  return (
    <Card className="group card-hover overflow-hidden">
      <div className="relative aspect-square bg-gray-100">
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingCart className="w-16 h-16 text-gray-400" />
          </div>
        )}
        
        {hasDiscount && (
          <Badge className="absolute top-2 left-2 bg-red-500 text-white">
            -{discountPercentage}%
          </Badge>
        )}

        {isOutOfStock && (
          <Badge className="absolute top-2 right-2 bg-gray-500 text-white">
            Out of Stock
          </Badge>
        )}

        {/* Quick Action Buttons */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <Link href={`/product/${product.id}`}>
                <Button size="sm" variant="secondary">
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
              </Link>
              <Button
                size="sm"
                onClick={handleAddToCart}
                disabled={addToCartMutation.isPending || isOutOfStock}
              >
                <ShoppingCart className="w-4 h-4 mr-1" />
                {addToCartMutation.isPending ? "Adding..." : "Add"}
              </Button>
            </div>
            {whatsappNumber && (
              <Button
                size="sm"
                onClick={handleWhatsAppOrder}
                className="bg-green-500 hover:bg-green-600 text-white w-full"
              >
                <FaWhatsapp className="w-4 h-4 mr-1" />
                WhatsApp-ka Order
              </Button>
            )}
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          {product.category && (
            <Badge variant="outline" className="text-xs">
              {product.category}
            </Badge>
          )}
          
          <h3 className="font-semibold text-neutral-900 line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          {product.description && (
            <p className="text-sm text-neutral-600 line-clamp-2">
              {product.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-primary">
                ${product.price}
              </span>
              {hasDiscount && (
                <span className="text-sm text-neutral-500 line-through">
                  ${product.compareAtPrice}
                </span>
              )}
            </div>
            
            {product.stockQuantity !== undefined && (
              <span className="text-xs text-neutral-500">
                {isOutOfStock ? "Out of stock" : `${product.stockQuantity} left`}
              </span>
            )}
          </div>

          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {product.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {product.tags.length > 2 && (
                <Badge variant="outline" className="text-xs">
                  +{product.tags.length - 2}
                </Badge>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
