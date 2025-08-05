import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Create Your Account",
      description: "Sign up for free and choose your store name. No credit card required to get started.",
      color: "bg-primary",
    },
    {
      number: 2,
      title: "Add Your Products",
      description: "Upload product photos, descriptions, and prices. Our tools make it easy to manage your inventory.",
      color: "bg-secondary",
    },
    {
      number: 3,
      title: "Start Selling",
      description: "Share your store link and start receiving orders through multiple payment methods.",
      color: "bg-accent",
    },
  ];

  return (
    <section className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            Start Selling in 3 Simple Steps
          </h2>
          <p className="text-xl text-neutral-600">
            Get your online store up and running in minutes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                <span className="text-white text-xl font-bold">{step.number}</span>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                {step.title}
              </h3>
              <p className="text-neutral-600">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/register">
            <Button size="lg" className="shadow-lg">
              Get Started Now - It's Free!
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
