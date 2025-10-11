import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Server, Database, Cpu, HardDrive, Wifi, Shield, Zap } from "lucide-react"

export function HostingSpecs() {
  const specifications = [
    {
      category: "Server Hardware",
      icon: Server,
      specs: [
        { label: "CPU", value: "Intel Xeon E5-2690 v4", highlight: true },
        { label: "RAM", value: "Up to 512GB DDR4", highlight: false },
        { label: "Storage", value: "NVMe SSD RAID 10", highlight: true },
        { label: "Network", value: "10Gbps Redundant", highlight: false },
      ],
    },
    {
      category: "Performance",
      icon: Zap,
      specs: [
        { label: "Uptime SLA", value: "99.9% Guaranteed", highlight: true },
        { label: "Response Time", value: "<200ms Average", highlight: true },
        { label: "PHP Version", value: "8.2 Latest", highlight: false },
        { label: "HTTP/2", value: "Enabled", highlight: false },
      ],
    },
    {
      category: "Security",
      icon: Shield,
      specs: [
        { label: "SSL Certificates", value: "Free Let's Encrypt", highlight: true },
        { label: "DDoS Protection", value: "Advanced Filtering", highlight: true },
        { label: "Malware Scanning", value: "Real-time", highlight: false },
        { label: "Firewall", value: "Web Application", highlight: false },
      ],
    },
    {
      category: "Data Centers",
      icon: Database,
      specs: [
        { label: "Locations", value: "12 Global DCs", highlight: true },
        { label: "Redundancy", value: "N+1 Power & Cooling", highlight: false },
        { label: "Connectivity", value: "Tier 1 Providers", highlight: true },
        { label: "Monitoring", value: "24/7 NOC", highlight: false },
      ],
    },
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Technical Specifications</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Enterprise-grade infrastructure designed for performance, reliability, and security.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {specifications.map((spec, index) => (
            <Card key={index} className="border-primary/20 hover:shadow-lg transition-all duration-300">
              <CardHeader className="text-center space-y-4 pb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <spec.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{spec.category}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {spec.specs.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{item.value}</span>
                      {item.highlight && (
                        <Badge variant="secondary" className="text-xs px-2 py-0">
                          Pro
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-6 text-center space-y-4">
              <Cpu className="w-12 h-12 text-primary mx-auto" />
              <h3 className="text-lg font-semibold">Latest Technology</h3>
              <p className="text-muted-foreground text-sm">
                We use the latest server hardware and software to ensure optimal performance.
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-6 text-center space-y-4">
              <HardDrive className="w-12 h-12 text-primary mx-auto" />
              <h3 className="text-lg font-semibold">SSD Storage</h3>
              <p className="text-muted-foreground text-sm">
                All hosting plans include high-speed SSD storage for faster website loading.
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-6 text-center space-y-4">
              <Wifi className="w-12 h-12 text-primary mx-auto" />
              <h3 className="text-lg font-semibold">Global Network</h3>
              <p className="text-muted-foreground text-sm">
                Our global CDN ensures fast loading times for visitors worldwide.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
