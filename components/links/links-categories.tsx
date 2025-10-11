import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Shield,
  Server,
  Globe,
  Code,
  Monitor,
  HardDrive,
  Zap,
  Users,
  Lock,
  Database,
  Smartphone,
  Cloud,
} from "lucide-react"

export function LinksCategories() {
  const categories = [
    {
      icon: Shield,
      title: "Cybersecurity Tools",
      description: "Security scanners, penetration testing tools, and vulnerability assessment resources.",
      count: 45,
      color: "bg-red-500/10 text-red-600",
    },
    {
      icon: Server,
      title: "Web Hosting",
      description: "Hosting providers, server management tools, and performance optimization resources.",
      count: 32,
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      icon: Globe,
      title: "Domains & DNS",
      description: "Domain registrars, DNS management tools, and domain analysis resources.",
      count: 28,
      color: "bg-green-500/10 text-green-600",
    },
    {
      icon: Code,
      title: "Development Tools",
      description: "IDEs, frameworks, libraries, and development utilities for web developers.",
      count: 38,
      color: "bg-purple-500/10 text-purple-600",
    },
    {
      icon: Monitor,
      title: "Monitoring & Analytics",
      description: "Website monitoring, uptime checkers, and analytics platforms.",
      count: 25,
      color: "bg-orange-500/10 text-orange-600",
    },
    {
      icon: HardDrive,
      title: "Backup & Recovery",
      description: "Backup solutions, disaster recovery tools, and data protection services.",
      count: 18,
      color: "bg-teal-500/10 text-teal-600",
    },
    {
      icon: Zap,
      title: "Performance Tools",
      description: "Speed testing, optimization tools, and performance monitoring solutions.",
      count: 22,
      color: "bg-yellow-500/10 text-yellow-600",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Team communication, project management, and collaboration platforms.",
      count: 15,
      color: "bg-pink-500/10 text-pink-600",
    },
    {
      icon: Lock,
      title: "Privacy & Encryption",
      description: "VPN services, encryption tools, and privacy-focused applications.",
      count: 20,
      color: "bg-indigo-500/10 text-indigo-600",
    },
    {
      icon: Database,
      title: "Database Tools",
      description: "Database management, migration tools, and database hosting services.",
      count: 16,
      color: "bg-cyan-500/10 text-cyan-600",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Mobile app development tools, testing platforms, and deployment services.",
      count: 12,
      color: "bg-lime-500/10 text-lime-600",
    },
    {
      icon: Cloud,
      title: "Cloud Services",
      description: "Cloud platforms, serverless solutions, and cloud management tools.",
      count: 30,
      color: "bg-sky-500/10 text-sky-600",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Browse by Category</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our organized collection of resources across different technology categories.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-primary/20 cursor-pointer"
            >
              <CardHeader className="space-y-4">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center ${category.color} group-hover:scale-110 transition-transform`}
                >
                  <category.icon className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{category.title}</CardTitle>
                  <div className="text-sm text-muted-foreground font-medium">{category.count} resources</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{category.description}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                >
                  Browse Category
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Can't find what you're looking for? We're always adding new resources.
          </p>
          <Button variant="outline" size="lg">
            Request a Resource
          </Button>
        </div>
      </div>
    </section>
  )
}
