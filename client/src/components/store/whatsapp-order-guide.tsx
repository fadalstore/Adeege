import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FaWhatsapp } from "react-icons/fa";
import { MessageCircle, Smartphone, ShoppingCart, CheckCircle } from "lucide-react";

interface WhatsAppOrderGuideProps {
  storeName: string;
  whatsappNumber: string;
}

export default function WhatsAppOrderGuide({ storeName, whatsappNumber }: WhatsAppOrderGuideProps) {
  const handleWhatsAppDemo = () => {
    const welcomeMessage = `🎉 *Welcome to ${storeName}*\n\n` +
      `Salaam! Excited to have you onboard.\n` +
      `Here's a quick start guide:\n\n` +
      `🏪 *Your Store:* Check out our products below\n\n` +
      `📱 *How to Order:*\n` +
      `1️⃣ Browse products\n` +
      `2️⃣ Click "WhatsApp Order" on any product\n` +
      `3️⃣ Send us the message\n` +
      `4️⃣ We'll confirm availability & payment\n\n` +
      `💬 *Need Help?* Just reply to any message\n\n` +
      `🚀 *Start Shopping:*\n` +
      `Choose any product and click the WhatsApp button!\n\n` +
      `Mahadsanid! 🙏`;

    const encodedMessage = encodeURIComponent(welcomeMessage);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <Card className="mb-8 border-green-200 bg-green-50">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center text-green-800">
          <FaWhatsapp className="mr-2 h-6 w-6" />
          WhatsApp Order System
          <Badge className="ml-2 bg-green-500">Active</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-neutral-900 flex items-center">
              <Smartphone className="mr-2 h-5 w-5 text-green-600" />
              Sida aad u order gareysid:
            </h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</div>
                <p className="text-sm">Browse products oo aad rabto</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</div>
                <p className="text-sm">Riix "WhatsApp Order" button-ka</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</div>
                <p className="text-sm">Send message automatically filled</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">4</div>
                <p className="text-sm">Waxaan ku reply garaynaa availability & payment</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-neutral-900 flex items-center">
              <MessageCircle className="mr-2 h-5 w-5 text-green-600" />
              Benefits-ka WhatsApp Order:
            </h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm">Direct communication la store-ka</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm">Real-time availability check</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm">Flexible payment options</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm">Easy wax kala hadal</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-green-200">
          <Button 
            onClick={handleWhatsAppDemo}
            className="bg-green-500 hover:bg-green-600 text-white"
          >
            <FaWhatsapp className="mr-2 h-4 w-4" />
            Try WhatsApp Order Demo
          </Button>
          <p className="text-sm text-neutral-600 mt-2">
            Click to see how the WhatsApp ordering system works - similar to Take App!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}