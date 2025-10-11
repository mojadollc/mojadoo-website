import { Card, CardContent } from "@/components/ui/card"
import { Shield, Zap, HardDrive, Headphones, RefreshCw, Globe } from "lucide-react"

export function HostingFeatures() {
  const features = [
    {
      icon: Shield,
      title: "Advanced Security",
      description: "DDoS protection, malware scanning, and automated security updates to keep your site safe.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "SSD storage, CDN integration, and optimized servers for maximum performance.",
    },
    {
      icon: HardDrive,
      title: "Daily Backups",
      description: "Automated daily backups with one-click restore functionality for peace of mind.",
    },
    {
      icon: Headphones,
      title: "Expert Support",
      description: "24/7 technical support from hosting experts via chat, phone, and email.",
    },
    {
      icon: RefreshCw,
      title: "Easy Migration",
      description: "Free website migration service with zero downtime guarantee.",
    },
    {
      icon: Globe,
      title: "Global CDN",
      description: "Worldwide content delivery network for faster loading times globally.",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Why Choose MOJADOO Hosting?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We provide enterprise-grade hosting infrastructure with the support and features you need to succeed.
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
