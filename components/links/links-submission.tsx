"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Send, Plus, Star } from "lucide-react"

export function LinksSubmission() {
  const [formData, setFormData] = useState({
    title: "",
    url: "",
    description: "",
    category: "",
    tags: "",
    submitterName: "",
    submitterEmail: "",
    featured: false,
    verified: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Resource submission:", formData)
    // Reset form
    setFormData({
      title: "",
      url: "",
      description: "",
      category: "",
      tags: "",
      submitterName: "",
      submitterEmail: "",
      featured: false,
      verified: false,
    })
  }

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const categories = [
    { value: "cybersecurity", label: "Cybersecurity Tools" },
    { value: "hosting", label: "Web Hosting" },
    { value: "domains", label: "Domains & DNS" },
    { value: "development", label: "Development Tools" },
    { value: "monitoring", label: "Monitoring & Analytics" },
    { value: "backup", label: "Backup & Recovery" },
    { value: "performance", label: "Performance Tools" },
    { value: "collaboration", label: "Collaboration" },
    { value: "privacy", label: "Privacy & Encryption" },
    { value: "database", label: "Database Tools" },
    { value: "mobile", label: "Mobile Development" },
    { value: "cloud", label: "Cloud Services" },
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Submit a Resource</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Know a great tool or resource? Help the community by submitting it to our directory.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Submission Form */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center">
                <Plus className="w-6 h-6 mr-2" />
                Add New Resource
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Resource Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., OWASP Top 10"
                    value={formData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="url">URL *</Label>
                  <Input
                    id="url"
                    type="url"
                    placeholder="https://example.com"
                    value={formData.url}
                    onChange={(e) => handleChange("url", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    rows={3}
                    placeholder="Brief description of the resource and why it's useful..."
                    value={formData.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => handleChange("category", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tags">Tags</Label>
                  <Input
                    id="tags"
                    placeholder="security, web, tools (comma-separated)"
                    value={formData.tags}
                    onChange={(e) => handleChange("tags", e.target.value)}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="submitterName">Your Name</Label>
                    <Input
                      id="submitterName"
                      placeholder="John Doe"
                      value={formData.submitterName}
                      onChange={(e) => handleChange("submitterName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="submitterEmail">Your Email</Label>
                    <Input
                      id="submitterEmail"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.submitterEmail}
                      onChange={(e) => handleChange("submitterEmail", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="verified"
                      checked={formData.verified}
                      onCheckedChange={(checked) => handleChange("verified", checked as boolean)}
                    />
                    <Label htmlFor="verified" className="text-sm">
                      I have personally used this resource and can verify its quality
                    </Label>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Submit Resource
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Submission Guidelines & Stats */}
          <div className="space-y-8">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-xl">Submission Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <div>
                      <p className="font-medium">Quality Resources Only</p>
                      <p className="text-muted-foreground text-sm">
                        Submit tools and resources that provide genuine value to the tech community.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <div>
                      <p className="font-medium">Working Links</p>
                      <p className="text-muted-foreground text-sm">
                        Ensure all URLs are active and lead to the intended resource.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <div>
                      <p className="font-medium">Accurate Descriptions</p>
                      <p className="text-muted-foreground text-sm">
                        Provide clear, honest descriptions of what the resource offers.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <div>
                      <p className="font-medium">No Spam or Self-Promotion</p>
                      <p className="text-muted-foreground text-sm">
                        Focus on community value rather than promotional content.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <Star className="w-12 h-12 text-primary mx-auto" />
                  <h3 className="text-xl font-semibold">Community Driven</h3>
                  <p className="text-muted-foreground">
                    Our resource directory is built by the community, for the community. Every submission is reviewed by
                    our team to ensure quality and relevance.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Submission Stats</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center space-y-2">
                    <div className="text-2xl font-bold text-primary">150+</div>
                    <div className="text-muted-foreground text-sm">Submissions This Month</div>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="text-2xl font-bold text-primary">95%</div>
                    <div className="text-muted-foreground text-sm">Approval Rate</div>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="text-2xl font-bold text-primary">24h</div>
                    <div className="text-muted-foreground text-sm">Average Review Time</div>
                  </div>
                  <div className="text-center space-y-2">
                    <div className="text-2xl font-bold text-primary">500+</div>
                    <div className="text-muted-foreground text-sm">Active Contributors</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
