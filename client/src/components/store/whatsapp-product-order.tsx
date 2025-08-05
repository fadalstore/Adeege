import { Button } from "@/components/ui/button";
import { FaWhatsapp } from "react-icons/fa";

interface WhatsAppProductOrderProps {
  product: any;
  storeName: string;
  whatsappNumber: string;
  className?: string;
}

export default function WhatsAppProductOrder({ 
  product, 
  storeName, 
  whatsappNumber, 
  className = "" 
}: WhatsAppProductOrderProps) {
  
  const handleWhatsAppOrder = () => {
    const productDetails = `
🛒 *Order Request - ${storeName}*

📦 *Product:* ${product.name}
💰 *Price:* $${product.price}
${product.description ? `📝 *Description:* ${product.description}` : ''}
${product.category ? `🏷️ *Category:* ${product.category}` : ''}

---

Salaam! Waxaan doonayaa inaan order ka sameeyo product-kan kor ku xusan.

Fadlan ii sheeg:
✅ Ma jira stock-ka?
✅ Goorma ayaan heli karaa?
✅ Sida lacag bixinta ah?
✅ Delivery/pickup option-ka?

Mahadsanid! 🙏
    `.trim();

    const encodedMessage = encodeURIComponent(productDetails);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <Button
      onClick={handleWhatsAppOrder}
      className={`bg-green-500 hover:bg-green-600 text-white ${className}`}
    >
      <FaWhatsapp className="w-4 h-4 mr-2" />
      WhatsApp-ka ku order garee
    </Button>
  );
}