import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Rocket, Phone, Shield, Headphones, Clock } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 gradient-bg text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-6">
          Ready to Start Your Online Business?
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Join thousands of merchants already selling with Take.so. Create your store in minutes, not days.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link href="/register">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white shadow-lg">
              <Rocket className="mr-2 h-5 w-5" />
              Create Your Store Now
            </Button>
          </Link>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-white text-white hover:bg-white hover:text-primary"
          >
            <Phone className="mr-2 h-5 w-5" />
            Talk to Sales
          </Button>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-blue-100">
          <div className="flex items-center">
            <Shield className="mr-2 h-4 w-4" />
            <span>30-day money back</span>
          </div>
          <div className="flex items-center">
            <Headphones className="mr-2 h-4 w-4" />
            <span>24/7 support</span>
          </div>
          <div className="flex items-center">
            <Clock className="mr-2 h-4 w-4" />
            <span>Setup in 5 minutes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
