import { Card } from "@/components/ui/card";
import { 
  Smartphone, 
  Wallet, 
  CreditCard, 
  DollarSign 
} from "lucide-react";
import { FaStripe, FaPaypal } from "react-icons/fa";

export default function PaymentMethods() {
  const paymentMethods = [
    {
      icon: Smartphone,
      name: "EVC Plus",
      provider: "Telesom",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: Wallet,
      name: "Edahab",
      provider: "Mobile Money",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: CreditCard,
      name: "Golis Saad",
      provider: "Banking",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: FaStripe,
      name: "Stripe",
      provider: "Global Cards",
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      icon: FaPaypal,
      name: "PayPal",
      provider: "Worldwide",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: DollarSign,
      name: "Cash",
      provider: "On Delivery",
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <section className="py-16 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Accept Payments From Anywhere
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Integrated with local Somaliland payment providers and global payment solutions for maximum reach
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <Card key={method.name} className="p-6 text-center card-hover">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${method.color}`}>
                  <Icon className="text-xl" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-1">{method.name}</h3>
                <p className="text-sm text-neutral-600">{method.provider}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
