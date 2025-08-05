import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Package, Upload, CheckCircle } from "lucide-react";
import { sampleProducts } from "@/data/sample-products";

interface BulkProductImporterProps {
  storeId: string;
  onClose: () => void;
}

export default function BulkProductImporter({ storeId, onClose }: BulkProductImporterProps) {
  const { toast } = useToast();
  const [importing, setImporting] = useState(false);
  const [imported, setImported] = useState<string[]>([]);

  const importProductMutation = useMutation({
    mutationFn: async (productData: any) => {
      const response = await apiRequest("POST", "/api/products", {
        ...productData,
        storeId
      });
      return response.json();
    },
    onSuccess: (product) => {
      setImported(prev => [...prev, product.name]);
    },
    onError: (error: any) => {
      console.error("Error importing product:", error);
    },
  });

  const handleImportSamples = async () => {
    setImporting(true);
    setImported([]);

    try {
      // Import products one by one to avoid overwhelming the server
      for (const product of sampleProducts) {
        await importProductMutation.mutateAsync(product);
        // Small delay between imports
        await new Promise(resolve => setTimeout(resolve, 300));
      }

      toast({
        title: "Products Imported Successfully!",
        description: `Successfully imported ${sampleProducts.length} sample products to your store.`,
      });

      // Invalidate queries to refresh the data
      queryClient.invalidateQueries({ queryKey: ["/api/stores"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      
      setTimeout(() => {
        onClose();
      }, 2000);

    } catch (error) {
      toast({
        title: "Import Error",
        description: "Some products failed to import. Please try again.",
        variant: "destructive",
      });
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Package className="mr-2 h-5 w-5" />
            Import Sample Products
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-center">
            <Upload className="mx-auto h-16 w-16 text-neutral-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">
              Ku dar products tusaale ah
            </h3>
            <p className="text-neutral-600 mb-4">
              Waxaan kuu diyaarinay {sampleProducts.length} products oo kala duwan oo aad ku dari kartaa dukaankaaga si aad u bilowdo iibka.
            </p>
          </div>

          <div className="bg-neutral-50 p-4 rounded-lg">
            <h4 className="font-medium mb-2">Products-ka ku jira:</h4>
            <ul className="text-sm text-neutral-600 space-y-1">
              <li>• Shaati iyo Dirac traditional</li>
              <li>• Cuntada sida caano geel iyo malawax</li>
              <li>• Technology sida telefoonada</li>
              <li>• Fashion accessories</li>
              <li>• Hilib iyo cuntooyin kale</li>
            </ul>
          </div>

          {importing && (
            <div className="space-y-2">
              <div className="text-center text-sm text-neutral-600">
                Importing products... ({imported.length}/{sampleProducts.length})
              </div>
              {imported.map((productName, index) => (
                <div key={index} className="flex items-center text-sm text-green-600">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {productName}
                </div>
              ))}
            </div>
          )}

          <div className="flex gap-4">
            <Button
              onClick={handleImportSamples}
              disabled={importing}
              className="flex-1"
            >
              {importing ? "Importing..." : "Import Sample Products"}
            </Button>
            <Button
              variant="outline"
              onClick={onClose}
              disabled={importing}
            >
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}