import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Star } from "lucide-react"

export function SecurityPricing() {
  const plans = [
    {
      name: "Essential",
      description: "Perfect for small businesses getting started with cybersecurity.",
      features: [
        "Basic vulnerability scanning",
        "Email security monitoring",
        "Monthly security reports",
        "Business hours support",
        "Basic incident response",
      ],
      popular: false,
    },
    {
      name: "Professional",
      description: "Comprehensive security for growing businesses.",
      features: [
        "Advanced threat detection",
        "24/7 security monitoring",
        "Penetration testing (quarterly)",
        "Compliance assistance",
        "Priority incident response",
        "Security training for staff",
        "Dedicated security consultant",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      description: "Full-scale security solutions for large organizations.",
      features: [
        "Custom security architecture",
        "Advanced threat hunting",
        "Continuous penetration testing",
        "Full compliance management",
        "Immediate incident response",
        "Executive security briefings",
        "On-site security team",
      ],
      popular: false,
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Security Service Plans</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the right level of protection for your business. Contact us for custom pricing based on your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative ${plan.popular ? "border-primary shadow-lg scale-105" : "border-primary/20"} hover:shadow-lg transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center space-y-4 pb-8">
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-primary">Contact for Pricing</div>
                  <p className="text-muted-foreground">{plan.description}</p>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button className="w-full" variant={plan.popular ? "default" : "outline"} size="lg">
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Need a custom solution? Our security experts are here to help.</p>
          <Button variant="outline" size="lg">
            Schedule Consultation
          </Button>
        </div>
      </div>
    </section>
  )
}
