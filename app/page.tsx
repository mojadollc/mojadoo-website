import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AnimatedHero } from "@/components/animated-hero"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Server, Globe, Link, ArrowRight, CheckCircle, Users, Award, Clock, Smartphone, Code, Palette } from "lucide-react"
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MOJADOO - Professional Digital Solutions Philippines | Cybersecurity, Hosting, Mobile Apps',
  description: 'Leading digital solutions provider in Philippines. Enterprise cybersecurity, 99.9% uptime web hosting, domain services, mobile app development, web development & graphic design. Serving 500+ clients in Cebu and nationwide.',
  alternates: {
    canonical: '/',
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <AnimatedHero 
        title="" 
        subtitle="Professional Digital Solutions"
        description="Comprehensive cybersecurity, reliable hosting, domain management, and curated tech resources for your business success"
      >
        <Badge className="bg-white/20 text-white border-white/30 mb-4 text-sm">
          Professional Tech Solutions
        </Badge>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
          <Button className="bg-white hover:bg-gray-100 text-black font-medium px-8 py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all" asChild>
            <a href="#services">Explore Services</a>
          </Button>
          <Button variant="outline" className="border-2 border-white text-black bg-white hover:bg-gray-100 hover:text-black font-medium px-8 py-3 rounded-lg transform hover:scale-105 transition-all" asChild>
            <a href="/contact">Contact Us</a>
          </Button>
        </div>
      </AnimatedHero>

      {/* Stats Section */}
      <section className="py-12" style={{backgroundColor: '#f8fafc'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2" style={{color: '#051936'}}>500+</div>
              <div style={{color: '#0a2a5c'}}>Clients Protected</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2" style={{color: '#051936'}}>99.9%</div>
              <div style={{color: '#0a2a5c'}}>Uptime Guarantee</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2" style={{color: '#051936'}}>24/7</div>
              <div style={{color: '#0a2a5c'}}>Expert Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold mb-2" style={{color: '#051936'}}>10K+</div>
              <div style={{color: '#0a2a5c'}}>Domains Managed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{color: '#051936'}}>Complete Digital Solutions</h2>
            <p className="text-xl max-w-3xl mx-auto" style={{color: '#0a2a5c'}}>
              From cybersecurity to hosting, we provide everything your business needs to thrive online.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {/* Cybersecurity Service */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors" style={{backgroundColor: '#f1f5f9'}}>
                  <Shield className="h-8 w-8" style={{color: '#051936'}} />
                </div>
                <CardTitle style={{color: '#051936'}}>Cybersecurity</CardTitle>
                <CardDescription>Advanced threat protection and security consulting</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Threat Assessment
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Security Audits
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Incident Response
                  </li>
                </ul>
                <Button className="w-full" style={{backgroundColor: '#051936'}} asChild>
                  <a href="/cybersecurity">Learn More</a>
                </Button>
              </CardContent>
            </Card>

            {/* Hosting Service */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors" style={{backgroundColor: '#f1f5f9'}}>
                  <Server className="h-8 w-8" style={{color: '#051936'}} />
                </div>
                <CardTitle style={{color: '#051936'}}>Web Hosting</CardTitle>
                <CardDescription>Reliable, fast, and secure hosting solutions</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    99.9% Uptime SLA
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    SSD Storage
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    24/7 Support
                  </li>
                </ul>
                <Button className="w-full" style={{backgroundColor: '#051936'}} asChild>
                  <a href="/hosting">View Plans</a>
                </Button>
              </CardContent>
            </Card>

            {/* Domain Service */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors" style={{backgroundColor: '#f1f5f9'}}>
                  <Globe className="h-8 w-8" style={{color: '#051936'}} />
                </div>
                <CardTitle style={{color: '#051936'}}>Domain Services</CardTitle>
                <CardDescription>Register, transfer, and manage your domains</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Domain Search
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Easy Transfers
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    DNS Management
                  </li>
                </ul>
                <Button className="w-full" style={{backgroundColor: '#051936'}} asChild>
                  <a href="/domains">Search Domains</a>
                </Button>
              </CardContent>
            </Card>

            {/* Useful Links Service */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors" style={{backgroundColor: '#f1f5f9'}}>
                  <Link className="h-8 w-8" style={{color: '#051936'}} />
                </div>
                <CardTitle style={{color: '#051936'}}>Tech Resources</CardTitle>
                <CardDescription>Curated collection of useful tech tools and links</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Security Tools
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Dev Resources
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Industry News
                  </li>
                </ul>
                <Button className="w-full" style={{backgroundColor: '#051936'}} asChild>
                  <a href="/links">Browse Resources</a>
                </Button>
              </CardContent>
            </Card>

            {/* Mobile App Development Service */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors" style={{backgroundColor: '#f1f5f9'}}>
                  <Smartphone className="h-8 w-8" style={{color: '#051936'}} />
                </div>
                <CardTitle style={{color: '#051936'}}>Mobile App Development</CardTitle>
                <CardDescription>Custom mobile applications for iOS and Android</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    iOS & Android
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Cross-Platform
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    App Store Deploy
                  </li>
                </ul>
                <Button className="w-full" style={{backgroundColor: '#051936'}} asChild>
                  <a href="/contact">Get Quote</a>
                </Button>
              </CardContent>
            </Card>

            {/* Web Development Service */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors" style={{backgroundColor: '#f1f5f9'}}>
                  <Code className="h-8 w-8" style={{color: '#051936'}} />
                </div>
                <CardTitle style={{color: '#051936'}}>Web Development</CardTitle>
                <CardDescription>Modern websites and web applications</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Responsive Design
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    E-commerce
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    CMS Integration
                  </li>
                </ul>
                <Button className="w-full" style={{backgroundColor: '#051936'}} asChild>
                  <a href="/contact">Get Quote</a>
                </Button>
              </CardContent>
            </Card>

            {/* Graphics Service */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors" style={{backgroundColor: '#f1f5f9'}}>
                  <Palette className="h-8 w-8" style={{color: '#051936'}} />
                </div>
                <CardTitle style={{color: '#051936'}}>Graphics</CardTitle>
                <CardDescription>Professional graphic design and branding</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Logo Design
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Brand Identity
                  </li>
                  <li className="flex items-center text-sm" style={{color: '#0a2a5c'}}>
                    <CheckCircle className="h-4 w-4 mr-2" style={{color: '#051936'}} />
                    Marketing Materials
                  </li>
                </ul>
                <Button className="w-full" style={{backgroundColor: '#051936'}} asChild>
                  <a href="/contact">Get Quote</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20" style={{backgroundColor: '#f8fafc'}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{color: '#051936'}}>Why Choose MOJADOO?</h2>
            <p className="text-xl max-w-3xl mx-auto" style={{color: '#0a2a5c'}}>
              We combine expertise, reliability, and innovation to deliver exceptional digital solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{backgroundColor: '#051936'}}>
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{color: '#051936'}}>Expert Team</h3>
              <p style={{color: '#0a2a5c'}}>
                Our certified professionals bring years of experience in cybersecurity, hosting, and domain management
                to protect and grow your business.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{backgroundColor: '#051936'}}>
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{color: '#051936'}}>Proven Results</h3>
              <p style={{color: '#0a2a5c'}}>
                With 500+ satisfied clients and 99.9% uptime, we deliver consistent, reliable results that help
                businesses thrive in the digital landscape.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{backgroundColor: '#051936'}}>
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4" style={{color: '#051936'}}>24/7 Support</h3>
              <p style={{color: '#0a2a5c'}}>
                Round-the-clock monitoring and support ensure your digital assets are always protected and performing at
                their best.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-white" style={{backgroundColor: '#051936'}}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Secure Your Digital Future?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto" style={{color: '#e2e8f0'}}>
            Join hundreds of businesses that trust MOJADOO for their cybersecurity, hosting, and domain needs. Get
            started today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4" asChild>
              <a href="/contact">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-4 bg-transparent hover:text-white" style={{borderColor: '#0a2a5c', color: '#e2e8f0', '--tw-ring-color': '#0a2a5c'}}
              asChild
            >
              <a href="/contact">Schedule Consultation</a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
