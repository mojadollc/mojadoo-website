"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ExternalLink, Search, Filter, Star, Clock } from "lucide-react"

interface LinkResource {
  id: string
  title: string
  description: string
  url: string
  category: string
  tags: string[]
  featured: boolean
  addedDate: string
  rating: number
}

export function LinksDirectory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("featured")

  // Mock data - in production this would come from a database or CMS
  const resources: LinkResource[] = [
    {
      id: "1",
      title: "OWASP Top 10",
      description: "The most critical web application security risks and how to prevent them.",
      url: "https://owasp.org/www-project-top-ten/",
      category: "cybersecurity",
      tags: ["security", "web", "vulnerabilities"],
      featured: true,
      addedDate: "2024-01-15",
      rating: 5,
    },
    {
      id: "2",
      title: "Nmap Network Scanner",
      description: "Free and open source utility for network discovery and security auditing.",
      url: "https://nmap.org/",
      category: "cybersecurity",
      tags: ["network", "scanning", "security"],
      featured: true,
      addedDate: "2024-01-10",
      rating: 5,
    },
    {
      id: "3",
      title: "Let's Encrypt",
      description: "Free, automated, and open certificate authority for SSL/TLS certificates.",
      url: "https://letsencrypt.org/",
      category: "hosting",
      tags: ["ssl", "certificates", "security"],
      featured: true,
      addedDate: "2024-01-12",
      rating: 5,
    },
    {
      id: "4",
      title: "Cloudflare DNS",
      description: "Fast and secure DNS resolver with privacy protection.",
      url: "https://1.1.1.1/",
      category: "domains",
      tags: ["dns", "privacy", "performance"],
      featured: false,
      addedDate: "2024-01-08",
      rating: 4,
    },
    {
      id: "5",
      title: "Wireshark",
      description: "World's foremost network protocol analyzer for troubleshooting and analysis.",
      url: "https://www.wireshark.org/",
      category: "cybersecurity",
      tags: ["network", "analysis", "protocol"],
      featured: true,
      addedDate: "2024-01-14",
      rating: 5,
    },
    {
      id: "6",
      title: "GTmetrix",
      description: "Website performance testing and optimization recommendations.",
      url: "https://gtmetrix.com/",
      category: "hosting",
      tags: ["performance", "optimization", "testing"],
      featured: false,
      addedDate: "2024-01-11",
      rating: 4,
    },
    {
      id: "7",
      title: "Namecheap",
      description: "Domain registration and web hosting services with competitive pricing.",
      url: "https://www.namecheap.com/",
      category: "domains",
      tags: ["registration", "hosting", "domains"],
      featured: false,
      addedDate: "2024-01-09",
      rating: 4,
    },
    {
      id: "8",
      title: "Burp Suite",
      description: "Integrated platform for performing security testing of web applications.",
      url: "https://portswigger.net/burp",
      category: "cybersecurity",
      tags: ["web", "testing", "security"],
      featured: true,
      addedDate: "2024-01-13",
      rating: 5,
    },
  ]

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "cybersecurity", label: "Cybersecurity" },
    { value: "hosting", label: "Web Hosting" },
    { value: "domains", label: "Domains & DNS" },
    { value: "development", label: "Development" },
    { value: "monitoring", label: "Monitoring" },
    { value: "backup", label: "Backup & Recovery" },
  ]

  const filteredResources = resources
    .filter((resource) => {
      const matchesSearch =
        resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

      const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory

      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "featured":
          return b.featured ? 1 : -1
        case "newest":
          return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()
        case "rating":
          return b.rating - a.rating
        case "alphabetical":
          return a.title.localeCompare(b.title)
        default:
          return 0
      }
    })

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Resource Directory</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Browse our comprehensive collection of tools and resources organized by category.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured First</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="alphabetical">Alphabetical</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredResources.length} of {resources.length} resources
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <Card key={resource.id} className="group hover:shadow-lg transition-all duration-300 border-primary/20">
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{resource.title}</CardTitle>
                  {resource.featured && (
                    <Badge className="bg-accent text-accent-foreground">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="text-xs">
                    {categories.find((cat) => cat.value === resource.category)?.label}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: resource.rating }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{resource.description}</p>

                <div className="flex flex-wrap gap-1">
                  {resource.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>Added {new Date(resource.addedDate).toLocaleDateString()}</span>
                  </div>
                  <Button asChild size="sm" variant="outline">
                    <a href={resource.url} target="_blank" rel="noopener noreferrer">
                      Visit
                      <ExternalLink className="w-3 h-3 ml-2" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No resources found matching your criteria.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
