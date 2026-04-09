import { useState } from "react";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/Card";
import { 
  CheckCircle, 
  X, 
  Zap, 
  Crown, 
  Rocket,
  ArrowRight,
  HelpCircle
} from "lucide-react";

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const plans = [
    {
      name: "Starter",
      icon: Zap,
      description: "Perfect for freelancers and solo entrepreneurs",
      monthlyPrice: 16999,
      yearlyPrice: 169990,
      features: [
        { name: "Dedicated desk", included: true },
        { name: "24/7 access", included: true },
        { name: "High-speed WiFi", included: true },
        { name: "Coffee & tea", included: true },
        { name: "5 meeting room hours/month", included: true },
        { name: "Mail handling", included: true },
        { name: "Printing credits (50 pages)", included: true },
        { name: "Private office", included: false },
        { name: "Dedicated phone line", included: false },
        { name: "Custom branding", included: false }
      ],
      popular: false,
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Professional",
      icon: Crown,
      description: "Ideal for small teams and growing businesses",
      monthlyPrice: 42999,
      yearlyPrice: 429990,
      features: [
        { name: "Private office (2-4 people)", included: true },
        { name: "24/7 access", included: true },
        { name: "High-speed WiFi", included: true },
        { name: "Coffee & tea", included: true },
        { name: "20 meeting room hours/month", included: true },
        { name: "Mail handling", included: true },
        { name: "Unlimited printing", included: true },
        { name: "Dedicated phone line", included: true },
        { name: "Custom branding", included: true },
        { name: "Priority support", included: true }
      ],
      popular: true,
      color: "from-primary to-secondary"
    },
    {
      name: "Enterprise",
      icon: Rocket,
      description: "For established teams requiring premium services",
      monthlyPrice: 85999,
      yearlyPrice: 859990,
      features: [
        { name: "Private office suite (5-10 people)", included: true },
        { name: "24/7 access", included: true },
        { name: "Dedicated fiber internet", included: true },
        { name: "Premium amenities", included: true },
        { name: "Unlimited meeting rooms", included: true },
        { name: "Mail & package handling", included: true },
        { name: "Unlimited printing & scanning", included: true },
        { name: "Multiple phone lines", included: true },
        { name: "Full custom branding", included: true },
        { name: "Dedicated account manager", included: true }
      ],
      popular: false,
      color: "from-purple-500 to-pink-500"
    }
  ];

  const addons = [
    { name: "Additional meeting room hours", price: "₹2,199/hour" },
    { name: "Virtual office address", price: "₹4,199/month" },
    { name: "Dedicated parking spot", price: "₹8,499/month" },
    { name: "Storage locker", price: "₹6,799/month" },
    { name: "Mail forwarding service", price: "₹2,499/month" }
  ];

  const getPrice = (plan) => {
    const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
    const period = billingCycle === "monthly" ? "month" : "year";
    const savings = billingCycle === "yearly" ? Math.round(((plan.monthlyPrice * 12 - plan.yearlyPrice) / (plan.monthlyPrice * 12)) * 100) : 0;
    
    // Format price with Indian numbering system
    const formattedPrice = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
    
    return { price: formattedPrice, period, savings };
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-6 mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold">
            Choose Your
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {" "}Perfect Plan
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Flexible pricing designed to grow with your business. All plans include our core amenities.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm font-medium ${billingCycle === "monthly" ? "text-foreground" : "text-muted-foreground"}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                billingCycle === "yearly" ? "bg-primary" : "bg-muted"
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  billingCycle === "yearly" ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${billingCycle === "yearly" ? "text-foreground" : "text-muted-foreground"}`}>
              Yearly
            </span>
            {billingCycle === "yearly" && (
              <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                Save up to 17%
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {plans.map((plan) => {
            const { price, period, savings } = getPrice(plan);
            const Icon = plan.icon;
            
            return (
              <Card 
                key={plan.name} 
                className={`relative ${plan.popular ? 'border-primary shadow-2xl scale-105 z-10' : 'border-border'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className={`bg-gradient-to-r ${plan.color} text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg`}>
                      Most Popular
                    </span>
                  </div>
                )}
                
                <CardHeader className="text-center pb-8">
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                  
                  <div className="mt-6">
                    <div className="flex items-baseline justify-center space-x-2">
                      <span className="text-5xl font-bold text-primary">{price}</span>
                      <span className="text-muted-foreground">/{period}</span>
                    </div>
                    {savings > 0 && (
                      <p className="text-sm text-primary font-medium mt-2">
                        Save {savings}% with yearly billing
                      </p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        {feature.included ? (
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                        )}
                        <span className={`text-sm ${feature.included ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className={`w-full ${plan.popular ? '' : 'variant-outline'}`}
                    variant={plan.popular ? "default" : "outline"}
                    size="lg"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Add-ons Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Optional Add-ons</CardTitle>
              <CardDescription>Enhance your workspace with additional services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {addons.map((addon, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg border bg-muted/30">
                    <span className="font-medium">{addon.name}</span>
                    <span className="text-primary font-bold">{addon.price}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about our pricing</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Can I switch plans later?",
                a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle."
              },
              {
                q: "Is there a setup fee?",
                a: "No setup fees. You only pay for your chosen plan and any optional add-ons you select."
              },
              {
                q: "What's your cancellation policy?",
                a: "You can cancel anytime with 30 days notice. We'll refund any unused portion of your subscription."
              },
              {
                q: "Do you offer day passes?",
                a: "Yes! Day passes are available for ₹2,499/day. Perfect for trying out our space before committing to a plan."
              }
            ].map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <HelpCircle className="h-5 w-5 text-primary mr-2" />
                    {faq.q}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="pt-8 pb-8">
              <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
              <p className="text-muted-foreground mb-6">
                Our team is here to help you find the perfect workspace solution
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button size="lg">
                  Schedule a Call
                </Button>
                <Button variant="outline" size="lg">
                  Contact Sales
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
