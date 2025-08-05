import { Card } from "@/components/ui/card";
import { 
  Store, 
  TrendingUp, 
  Smartphone, 
  Shield, 
  Headphones,
  ArrowRight 
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function FeaturesSection() {
  const features = [
    {
      icon: Store,
      title: "Easy Store Builder",
      description: "Create beautiful stores in minutes with our drag-and-drop builder. No coding skills required.",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: TrendingUp,
      title: "Sales Analytics",
      description: "Track your sales, customers, and growth with detailed analytics and reporting tools.",
      color: "bg-secondary/10 text-secondary",
    },
    {
      icon: FaWhatsapp,
      title: "WhatsApp Orders",
      description: "Let customers order directly through WhatsApp for a familiar shopping experience.",
      color: "bg-green-100 text-green-500",
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Your store looks perfect on all devices with our mobile-first design approach.",
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Bank-level security with SSL encryption and secure payment processing.",
      color: "bg-red-100 text-red-600",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Get help when you need it with our dedicated support team in Somali and English.",
      color: "bg-indigo-100 text-indigo-600",
    },
  ];

  return (
    <section id="features" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Everything You Need to Sell Online
          </h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Powerful tools to create, manage, and grow your online business
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="p-8 card-hover">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 ${feature.color}`}>
                  <Icon className="text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 mb-4">{feature.description}</p>
                <a
                  href="#"
                  className="text-primary font-medium hover:text-primary/80 transition-colors inline-flex items-center"
                >
                  Learn more <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
