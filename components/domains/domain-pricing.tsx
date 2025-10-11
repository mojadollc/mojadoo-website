import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"

export function DomainPricing() {
  const domainCategories = [
    {
      category: "Popular Extensions",
      description: "Most common domain extensions for businesses",
      domains: [
        { ext: ".com", price: "$12.99", renewal: "$14.99", popular: true },
        { ext: ".net", price: "$14.99", renewal: "$16.99", popular: false },
        { ext: ".org", price: "$13.99", renewal: "$15.99", popular: false },
        { ext: ".info", price: "$19.99", renewal: "$21.99", popular: false },
      ],
    },
    {
      category: "Tech & Startup",
      description: "Perfect for technology companies and startups",
      domains: [
        { ext: ".io", price: "$49.99", renewal: "$59.99", popular: true },
        { ext: ".tech", price: "$39.99", renewal: "$49.99", popular: false },
        { ext: ".app", price: "$19.99", renewal: "$24.99", popular: false },
        { ext: ".dev", price: "$15.99", renewal: "$19.99", popular: false },
      ],
    },
    {
      category: "Business & Professional",
      description: "Ideal for professional services and businesses",
      domains: [
        { ext: ".co", price: "$29.99", renewal: "$34.99", popular: true },
        { ext: ".biz", price: "$17.99", renewal: "$19.99", popular: false },
        { ext: ".pro", price: "$24.99", renewal: "$29.99", popular: false },
        { ext: ".company", price: "$19.99", renewal: "$24.99", popular: false },
      ],
    },
    {
      category: "Creative & Media",
      description: "Great for creative professionals and media companies",
      domains: [
        { ext: ".design", price: "$49.99", renewal: "$59.99", popular: false },
        { ext: ".studio", price: "$29.99", renewal: "$34.99", popular: false },
        { ext: ".media", price: "$39.99", renewal: "$44.99", popular: false },
        { ext: ".art", price: "$19.99", renewal: "$24.99", popular: true },
      ],
    },
  ]

  const includedFeatures = [
    "Free Domain Privacy Protection",
    "DNS Management Tools",
    "Email Forwarding",
    "24/7 Customer Support",
    "Easy Domain Transfer",
    "Auto-Renewal Options",
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Domain Pricing</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Competitive pricing on hundreds of domain extensions. All domains include essential features at no extra
            cost.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {domainCategories.map((category, index) => (
            <Card key={index} className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-xl">{category.category}</CardTitle>
                <p className="text-muted-foreground">{category.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.domains.map((domain, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="font-semibold text-lg">{domain.ext}</span>
                      {domain.popular && <Badge className="bg-primary text-primary-foreground">Popular</Badge>}
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-primary">{domain.price}/year</div>
                      <div className="text-sm text-muted-foreground">Renews at {domain.renewal}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Included Features */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">What's Included with Every Domain</CardTitle>
            <p className="text-muted-foreground">
              All domains come with these essential features at no additional cost
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {includedFeatures.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-8">
          <p className="text-muted-foreground">
            * Prices shown are for first-year registration. Renewal prices may vary.
          </p>
        </div>
      </div>
    </section>
  )
}
