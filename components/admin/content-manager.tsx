"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit, Trash2, Plus, Save, X } from "lucide-react"

export function ContentManager() {
  const [editingService, setEditingService] = useState<string | null>(null)

  const services = [
    {
      id: "1",
      title: "Vulnerability Assessment",
      description: "Comprehensive security audits to identify and address potential vulnerabilities.",
      price: "$2,500",
      category: "cybersecurity",
      status: "active",
    },
    {
      id: "2",
      title: "Security Monitoring",
      description: "24/7 real-time monitoring and threat detection services.",
      price: "$500/month",
      category: "cybersecurity",
      status: "active",
    },
    {
      id: "3",
      title: "Shared Hosting",
      description: "Perfect for personal websites and small businesses.",
      price: "$4.99/month",
      category: "hosting",
      status: "active",
    },
    {
      id: "4",
      title: "VPS Hosting",
      description: "Scalable virtual private servers for growing businesses.",
      price: "$29.99/month",
      category: "hosting",
      status: "active",
    },
  ]

  const hostingPlans = [
    {
      id: "1",
      name: "Shared Hosting",
      price: "$4.99",
      features: ["10 GB Storage", "Unlimited Bandwidth", "Free SSL"],
      popular: false,
    },
    {
      id: "2",
      name: "VPS Hosting",
      price: "$29.99",
      features: ["50 GB Storage", "2 CPU Cores", "4 GB RAM"],
      popular: true,
    },
    {
      id: "3",
      name: "Dedicated Server",
      price: "$199.99",
      features: ["1 TB Storage", "8 CPU Cores", "32 GB RAM"],
      popular: false,
    },
  ]

  const domainPricing = [
    { extension: ".com", price: "$12.99", renewal: "$14.99" },
    { extension: ".net", price: "$14.99", renewal: "$16.99" },
    { extension: ".org", price: "$13.99", renewal: "$15.99" },
    { extension: ".io", price: "$49.99", renewal: "$59.99" },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Content Management</h1>
        <p className="text-muted-foreground">Manage services, pricing, and website content.</p>
      </div>

      <Tabs defaultValue="services" className="space-y-6">
        <TabsList>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="hosting">Hosting Plans</TabsTrigger>
          <TabsTrigger value="domains">Domain Pricing</TabsTrigger>
          <TabsTrigger value="pages">Pages</TabsTrigger>
        </TabsList>

        <TabsContent value="services" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Services Management</CardTitle>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Service
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {services.map((service) => (
                    <TableRow key={service.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{service.title}</p>
                          <p className="text-sm text-muted-foreground">{service.description}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{service.category}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">{service.price}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-500 text-white">{service.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingService(service.id)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hosting" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Hosting Plans</CardTitle>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Plan
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {hostingPlans.map((plan) => (
                  <Card key={plan.id} className="relative">
                    {plan.popular && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-primary text-primary-foreground">Popular</Badge>
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-lg">{plan.name}</CardTitle>
                      <div className="text-2xl font-bold text-primary">{plan.price}/month</div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        {plan.features.map((feature, index) => (
                          <div key={index} className="text-sm text-muted-foreground">
                            • {feature}
                          </div>
                        ))}
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="domains" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Domain Pricing</CardTitle>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Extension
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Extension</TableHead>
                    <TableHead>Registration Price</TableHead>
                    <TableHead>Renewal Price</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {domainPricing.map((domain, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{domain.extension}</TableCell>
                      <TableCell>{domain.price}</TableCell>
                      <TableCell>{domain.renewal}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pages" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Page Content Editor</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="page-title">Page Title</Label>
                  <Input id="page-title" placeholder="Enter page title" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="page-content">Page Content</Label>
                  <Textarea id="page-content" rows={10} placeholder="Enter page content..." className="min-h-[200px]" />
                </div>
                <div className="flex space-x-2">
                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                  <Button variant="outline">
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
