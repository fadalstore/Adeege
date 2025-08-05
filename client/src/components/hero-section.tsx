import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Rocket, Play, CheckCircle, Shield, Smartphone } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="gradient-bg text-white py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          <div className="lg:col-span-6">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Create Your <span className="text-yellow-300">Online Store</span> in Minutes
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-8">
              Build your e-commerce business with integrated Somaliland payments (EVC Plus, Edahab, Golis) and global payment solutions. No coding required.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/register">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white shadow-lg">
                  <Rocket className="mr-2 h-5 w-5" />
                  Create Your Store Free
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-blue-100">
              <div className="flex items-center">
                <CheckCircle className="mr-2 h-5 w-5 text-secondary" />
                <span>Free to start</span>
              </div>
              <div className="flex items-center">
                <Shield className="mr-2 h-5 w-5 text-secondary" />
                <span>Secure payments</span>
              </div>
              <div className="flex items-center">
                <Smartphone className="mr-2 h-5 w-5 text-secondary" />
                <span>Mobile ready</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 mt-12 lg:mt-0">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="E-commerce dashboard interface"
              className="rounded-xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
