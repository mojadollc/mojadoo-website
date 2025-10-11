import { Card, CardContent } from "@/components/ui/card"
import { Clock, Award, Users, TrendingUp, CheckCircle, Zap } from "lucide-react"

export function SecurityFeatures() {
  const features = [
    {
      icon: Clock,
      title: "24/7 Monitoring",
      description: "Round-the-clock security monitoring with immediate threat response capabilities.",
    },
    {
      icon: Award,
      title: "Certified Experts",
      description: "Our team holds industry certifications including CISSP, CEH, and CISM.",
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description: "Personal security consultant assigned to your account for ongoing support.",
    },
    {
      icon: TrendingUp,
      title: "Advanced Analytics",
      description: "AI-powered threat detection and predictive security analytics.",
    },
    {
      icon: CheckCircle,
      title: "Compliance Ready",
      description: "Meet regulatory requirements with our compliance-focused security solutions.",
    },
    {
      icon: Zap,
      title: "Rapid Response",
      description: "Average 15-minute response time for critical security incidents.",
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Why Choose MOJADOO Security?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We combine cutting-edge technology with expert knowledge to deliver unparalleled cybersecurity protection.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-primary/20">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
