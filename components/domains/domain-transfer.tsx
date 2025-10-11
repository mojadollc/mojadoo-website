"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight, CheckCircle, Clock, DollarSign } from "lucide-react"

export function DomainTransfer() {
  const [transferDomain, setTransferDomain] = useState("")

  const transferSteps = [
    {
      step: 1,
      title: "Unlock Your Domain",
      description: "Unlock your domain at your current registrar and get the authorization code.",
    },
    {
      step: 2,
      title: "Start Transfer",
      description: "Enter your domain name and authorization code to begin the transfer process.",
    },
    {
      step: 3,
      title: "Confirm Transfer",
      description: "Confirm the transfer via email and wait for the process to complete (5-7 days).",
    },
  ]

  const transferBenefits = [
    "Free 1-year extension with transfer",
    "Free domain privacy protection",
    "24/7 expert support",
    "Easy DNS management",
    "Competitive renewal rates",
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Transfer Your Domain</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Switch to MOJADOO and get better pricing, superior support, and powerful management tools.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Transfer Form */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl">Start Domain Transfer</CardTitle>
              <p className="text-muted-foreground">Transfer your domain to MOJADOO and get a free 1-year extension.</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="domain">Domain Name</Label>
                <Input
                  id="domain"
                  placeholder="example.com"
                  value={transferDomain}
                  onChange={(e) => setTransferDomain(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="authcode">Authorization Code</Label>
                <Input id="authcode" placeholder="Enter your auth code" type="password" />
              </div>

              <div className="bg-primary/5 p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Transfer Pricing</span>
                </div>
                <p className="text-muted-foreground text-sm">
                  Most domains transfer for the same price as renewal, plus you get a free 1-year extension.
                </p>
              </div>

              <Button size="lg" className="w-full">
                Start Transfer
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Transfer Process & Benefits */}
          <div className="space-y-8">
            {/* Transfer Steps */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-xl">Transfer Process</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {transferSteps.map((step, index) => (
                  <div key={index} className="flex space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">{step.step}</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{step.title}</h4>
                      <p className="text-muted-foreground text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Transfer Benefits */}
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-xl">Why Transfer to MOJADOO?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {transferBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Transfer Timeline */}
            <Card className="border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <Clock className="w-8 h-8 text-primary" />
                  <div>
                    <h3 className="font-semibold">Transfer Timeline</h3>
                    <p className="text-muted-foreground">
                      Domain transfers typically complete within 5-7 days. You'll receive email updates throughout the
                      process.
                    </p>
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
