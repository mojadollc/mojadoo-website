import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AnimatedHero } from "@/components/animated-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Award, ExternalLink, Mail } from "lucide-react"

export default function PartnersPage() {
  const partners = [
    {
      name: "CyberShield Corp",
      category: "Cybersecurity",
      description: "Leading cybersecurity solutions provider specializing in enterprise threat detection and response.",
      logo: "/cybersecurity-logo.png",
      website: "https://cybershield.example.com",
      services: ["Threat Detection", "Incident Response", "Security Audits"],
      established: "2018",
    },
    {
      name: "CloudHost Pro",
      category: "Hosting",
      description: "Premium cloud hosting services with 99.9% uptime guarantee and enterprise-grade infrastructure.",
      logo: "/cloud-hosting-logo.png",
      website: "https://cloudhost.example.com",
      services: ["Cloud Hosting", "VPS", "Dedicated Servers"],
      established: "2015",
    },
    {
      name: "DomainMaster",
      category: "Domain Services",
      description: "Comprehensive domain registration and management services with competitive pricing.",
      logo: "/placeholder-wpnm3.png",
      website: "https://domainmaster.example.com",
      services: ["Domain Registration", "DNS Management", "SSL Certificates"],
      established: "2012",
    },
    {
      name: "TechInnovate Solutions",
      category: "Development",
      description: "Full-stack development agency creating cutting-edge web and mobile applications.",
      logo: "/placeholder-uuhmh.png",
      website: "https://techinnovate.example.com",
      services: ["Web Development", "Mobile Apps", "API Integration"],
      established: "2020",
    },
  ]

  const portfolioProjects = [
    {
      title: "SecureBank Online Platform",
      category: "Cybersecurity & Web Development",
      description: "Complete security overhaul and modern web platform for a regional banking institution.",
      image: "/secure-banking-platform-interface.png",
      technologies: ["Next.js", "Supabase", "Stripe", "Advanced Encryption"],
      year: "2024",
      client: "Regional Bank Corp",
    },
    {
      title: "E-Commerce Security Suite",
      category: "Cybersecurity",
      description: "Comprehensive security implementation for high-traffic e-commerce platform.",
      image: "/ecommerce-security-dashboard.png",
      technologies: ["Security Monitoring", "DDoS Protection", "Payment Security"],
      year: "2023",
      client: "MegaStore Online",
    },
    {
      title: "Cloud Migration Project",
      category: "Hosting & Infrastructure",
      description: "Complete cloud migration and optimization for manufacturing company.",
      image: "/cloud-infrastructure-diagram.png",
      technologies: ["AWS", "Docker", "Kubernetes", "Load Balancing"],
      year: "2023",
      client: "Industrial Solutions Inc",
    },
    {
      title: "Domain Portfolio Management",
      category: "Domain Services",
      description: "Automated domain portfolio management system for investment firm.",
      image: "/domain-management-dashboard.png",
      technologies: ["GoDaddy API", "Automated Renewals", "Analytics Dashboard"],
      year: "2024",
      client: "Domain Investments LLC",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <AnimatedHero 
        title="Strategic Partnerships" 
        subtitle="& Success Stories"
        description="Explore our network of trusted industry partners and proven track record of successful implementations across cybersecurity, hosting, and enterprise technology solutions"
      >
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
          <Button className="bg-white hover:bg-gray-100 text-black font-medium px-8 py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all">
            <Mail className="w-5 h-5 mr-2" />
            Become a Partner
          </Button>
          <Button variant="outline" className="border-2 border-white text-black bg-white hover:bg-gray-100 hover:text-black font-medium px-8 py-3 rounded-lg transform hover:scale-105 transition-all">
            <ExternalLink className="w-5 h-5 mr-2" />
            View All Projects
          </Button>
        </div>
      </AnimatedHero>

      {/* Partners Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Trusted Partners</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We collaborate with industry-leading companies to deliver comprehensive solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {partners.map((partner, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <img
                      src={partner.logo || "/placeholder.svg"}
                      alt={`${partner.name} logo`}
                      className="h-12 object-contain"
                    />
                    <Badge variant="secondary">{partner.category}</Badge>
                  </div>
                  <CardTitle className="text-xl">{partner.name}</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Established {partner.established}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{partner.description}</p>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Services:</h4>
                    <div className="flex flex-wrap gap-2">
                      {partner.services.map((service, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Visit Partner
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Project Portfolio</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing our successful implementations and client solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {portfolioProjects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary/90 text-primary-foreground">{project.year}</Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {project.category}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{project.client}</span>
                  </div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Case Study
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="w-16 h-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Partner with MOJADOO?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join our network of trusted partners and let's create innovative solutions together. Contact us to discuss
            partnership opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              <Mail className="w-5 h-5 mr-2" />
              Contact Partnership Team
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              <Users className="w-5 h-5 mr-2" />
              Partner Application
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
