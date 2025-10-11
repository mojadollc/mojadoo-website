import { Card, CardContent } from "@/components/ui/card"
import { Shield, Settings, Mail, RefreshCw, Lock, Headphones } from "lucide-react"

export function DomainFeatures() {
  const features = [
    {
      icon: Shield,
      title: "Domain Privacy Protection",
      description: "Keep your personal information private with free WHOIS privacy protection on all domains.",
    },
    {
      icon: Settings,
      title: "Easy DNS Management",
      description: "Full control over your domain's DNS settings with our intuitive management interface.",
    },
    {
      icon: Mail,
      title: "Email Forwarding",
      description: "Forward emails from your domain to any existing email address for seamless communication.",
    },
    {
      icon: RefreshCw,
      title: "Auto-Renewal",
      description: "Never lose your domain with automatic renewal options and expiration notifications.",
    },
    {
      icon: Lock,
      title: "Domain Lock",
      description: "Protect your domain from unauthorized transfers with our domain lock security feature.",
    },
    {
      icon: Headphones,
      title: "Expert Support",
      description: "24/7 domain support from our experienced team to help with any domain-related questions.",
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Domain Management Features</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Powerful tools and features to help you manage your domains with confidence and ease.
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
