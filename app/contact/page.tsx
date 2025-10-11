"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AnimatedHero } from "@/components/animated-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin } from "lucide-react"
import emailjs from '@emailjs/browser'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    service: "",
    message: ""
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      await emailjs.send(
        'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
        'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
        {
          to_email: 'mojado.llc@gmail.com',
          from_name: formData.name,
          company: formData.company,
          from_email: formData.email,

          service_type: formData.service,
          message: formData.message,
        },
        'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
      )
      
      setSubmitStatus("success")
      setFormData({ name: "", company: "", email: "", service: "", message: "" })
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <AnimatedHero 
        title="Get In Touch" 
        subtitle="We're Here to Help"
        description="Connect with our expert team to discuss your cybersecurity, hosting, and digital solution requirements"
      />

      {/* Contact Form Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-4" style={{color: '#051936'}}>Get In Touch</h2>
                <p className="text-lg" style={{color: '#0a2a5c'}}>
                  Ready to transform your digital presence? Contact us today to discuss your project requirements.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{backgroundColor: '#f1f5f9'}}>
                    <Mail className="w-6 h-6" style={{color: '#051936'}} />
                  </div>
                  <div>
                    <h3 className="font-semibold" style={{color: '#051936'}}>Email</h3>
                    <p style={{color: '#0a2a5c'}}>mojado.llc@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{backgroundColor: '#f1f5f9'}}>
                    <Phone className="w-6 h-6" style={{color: '#051936'}} />
                  </div>
                  <div>
                    <h3 className="font-semibold" style={{color: '#051936'}}>Phone</h3>
                    <p style={{color: '#0a2a5c'}}>Available upon request</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{backgroundColor: '#f1f5f9'}}>
                    <MapPin className="w-6 h-6" style={{color: '#051936'}} />
                  </div>
                  <div>
                    <h3 className="font-semibold" style={{color: '#051936'}}>Location</h3>
                    <p style={{color: '#0a2a5c'}}>Remote Services Worldwide</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle style={{color: '#051936'}}>Send us a message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="company">Company Name (Optional)</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="service">Type of Services Required *</Label>
                    <Select value={formData.service} onValueChange={(value) => handleChange("service", value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="website-development">Website Development</SelectItem>
                        <SelectItem value="mobile-app">Mobile App</SelectItem>
                        <SelectItem value="graphics-logo">Graphics Logo Creation</SelectItem>
                        <SelectItem value="cybersecurity">Cybersecurity</SelectItem>
                        <SelectItem value="hosting">Web Hosting</SelectItem>
                        <SelectItem value="domains">Domain Services</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">Message Inquiry *</Label>
                    <Textarea
                      id="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      required
                    />
                  </div>

                  {submitStatus === "success" && (
                    <div className="text-sm" style={{color: '#051936'}}>
                      Message sent successfully! We'll get back to you soon.
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="text-red-600 text-sm">
                      Failed to send message. Please try again or email us directly.
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full"
                    style={{backgroundColor: '#051936'}}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}