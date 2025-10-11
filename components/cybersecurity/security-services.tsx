import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Eye, Lock, AlertTriangle, FileSearch, Users, ArrowRight } from "lucide-react"

export function SecurityServices() {
  const services = [
    {
      icon: Shield,
      title: "Vulnerability Assessment",
      description: "Comprehensive security audits to identify and address potential vulnerabilities in your systems.",
      features: ["Network scanning", "Web application testing", "Infrastructure analysis", "Detailed reporting"],
      price: "Starting at $2,500",
    },
    {
      icon: Eye,
      title: "Security Monitoring",
      description: "24/7 real-time monitoring and threat detection to keep your business safe around the clock.",
      features: ["Real-time alerts", "Threat intelligence", "Incident response", "Monthly reports"],
      price: "Starting at $500/month",
    },
    {
      icon: Lock,
      title: "Penetration Testing",
      description: "Ethical hacking services to test your defenses and identify security weaknesses.",
      features: ["Manual testing", "Automated scans", "Social engineering tests", "Remediation guidance"],
      price: "Starting at $5,000",
    },
    {
      icon: AlertTriangle,
      title: "Incident Response",
      description: "Rapid response team to handle security breaches and minimize damage to your business.",
      features: ["Emergency response", "Forensic analysis", "Recovery planning", "Legal compliance"],
      price: "Starting at $1,000/incident",
    },
    {
      icon: FileSearch,
      title: "Compliance Auditing",
      description: "Ensure your business meets industry standards and regulatory requirements.",
      features: ["GDPR compliance", "ISO 27001", "SOC 2", "HIPAA compliance"],
      price: "Starting at $3,000",
    },
    {
      icon: Users,
      title: "Security Training",
      description: "Educate your team on cybersecurity best practices and threat awareness.",
      features: ["Phishing simulations", "Security workshops", "Policy development", "Ongoing support"],
      price: "Starting at $150/employee",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Our Security Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive cybersecurity solutions tailored to protect your business from evolving threats.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-primary/20">
              <CardHeader className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground">{service.description}</p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm text-foreground">Key Features:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t space-y-4">
                  <div className="text-lg font-semibold text-primary">{service.price}</div>
                  <Button className="w-full group">
                    Get Quote
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
