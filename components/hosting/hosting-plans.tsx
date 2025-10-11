import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Star, Server, Cloud, Database, Cpu } from "lucide-react"

export function HostingPlans() {
  const plans = [
    {
      icon: Server,
      name: "Shared Hosting",
      price: "$4.99",
      period: "/month",
      description: "Perfect for personal websites and small businesses.",
      features: [
        "10 GB SSD Storage",
        "Unlimited Bandwidth",
        "1 Website",
        "Free SSL Certificate",
        "cPanel Control Panel",
        "24/7 Support",
        "99.9% Uptime Guarantee",
      ],
      popular: false,
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      icon: Cloud,
      name: "VPS Hosting",
      price: "$29.99",
      period: "/month",
      description: "Scalable virtual private servers for growing businesses.",
      features: [
        "50 GB SSD Storage",
        "2 CPU Cores",
        "4 GB RAM",
        "Unlimited Bandwidth",
        "Root Access",
        "Free Backups",
        "Choice of OS",
        "Priority Support",
      ],
      popular: true,
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Database,
      name: "Cloud Hosting",
      price: "$19.99",
      period: "/month",
      description: "High-performance cloud infrastructure with auto-scaling.",
      features: [
        "25 GB SSD Storage",
        "Auto-scaling Resources",
        "CDN Integration",
        "Load Balancing",
        "Advanced Caching",
        "Real-time Monitoring",
        "API Access",
        "99.99% Uptime SLA",
      ],
      popular: false,
      color: "bg-purple-500/10 text-purple-600",
    },
    {
      icon: Cpu,
      name: "Dedicated Server",
      price: "$199.99",
      period: "/month",
      description: "Full server resources dedicated to your applications.",
      features: [
        "1 TB SSD Storage",
        "8 CPU Cores",
        "32 GB RAM",
        "Unlimited Bandwidth",
        "Full Root Access",
        "Hardware Firewall",
        "RAID Configuration",
        "White-glove Setup",
      ],
      popular: false,
      color: "bg-orange-500/10 text-orange-600",
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Choose Your Hosting Plan</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From shared hosting to dedicated servers, we have the perfect solution for your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative ${plan.popular ? "border-primary shadow-lg scale-105" : "border-primary/20"} hover:shadow-lg transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="w-3 h-3 mr-1" />
                    Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center space-y-4 pb-6">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${plan.color}`}>
                  <plan.icon className="w-8 h-8" />
                </div>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">
                    {plan.price}
                    <span className="text-lg text-muted-foreground font-normal">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Need a custom hosting solution? We can help design the perfect setup.
          </p>
          <Button variant="outline" size="lg">
            Contact Sales Team
          </Button>
        </div>
      </div>
    </section>
  )
}
