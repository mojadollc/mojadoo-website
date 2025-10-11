import Link from "next/link"
import { Shield, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-primary">MOJADOO</span>
            </Link>
            <p className="text-muted-foreground">
              Your trusted partner for cybersecurity, hosting, and domain solutions.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Services</h3>
            <div className="space-y-2">
              <Link href="/cybersecurity" className="block text-muted-foreground hover:text-primary transition-colors">
                Cybersecurity
              </Link>
              <Link href="/hosting" className="block text-muted-foreground hover:text-primary transition-colors">
                Web Hosting
              </Link>
              <Link href="/domains" className="block text-muted-foreground hover:text-primary transition-colors">
                Domain Services
              </Link>
              <Link href="/links" className="block text-muted-foreground hover:text-primary transition-colors">
                Useful Links
              </Link>
            </div>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Company</h3>
            <div className="space-y-2">
              <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <Link href="/blog" className="block text-muted-foreground hover:text-primary transition-colors">
                Blog
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>+63 9616175660</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Cebu Philippines</span>
              </div>
            </div>
          </div>

          {/* Partner Payments */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Partner Payments</h3>
            <div className="space-y-3">
              <div className="text-muted-foreground">
                <img src="https://www.xendit.co/wp-content/uploads/2022/01/Badges_3.svg" alt="Xendit" className="h-6 mb-2" />
                <div className="flex items-center space-x-2">
                  <svg className="w-10 h-6" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="48" height="32" rx="4" fill="#1434CB"/>
                    <path d="M20.5 11h-3.2l-2 10h3.2l2-10zm11.6 6.4l1.7-4.7 1 4.7h-2.7zm3.6 3.6h3l-2.6-10h-2.8c-.6 0-1.2.4-1.4.9l-5 9.1h3.4l.7-1.9h4.2l.5 1.9zm-6.6-3.3c0-2.6-3.6-2.8-3.6-4 0-.4.4-.8 1.2-.9.4 0 1.5.1 2.7.7l.5-2.3c-.7-.2-1.6-.5-2.7-.5-2.9 0-4.9 1.5-4.9 3.7 0 1.6 1.4 2.5 2.5 3 1.1.6 1.5.9 1.5 1.4 0 .8-.9 1.1-1.8 1.1-1.5 0-2.3-.4-3-.7l-.5 2.4c.7.3 2 .6 3.3.6 3.1 0 5.1-1.5 5.1-3.8l-.3-.7zm-11.7-6.7l-5 10h-3.4l-2.5-9.6c-.1-.6-.3-.8-.9-1-.9-.4-2.4-.7-3.7-.9l.1-.5h6.4c.8 0 1.5.5 1.7 1.4l1.6 8.3 3.9-9.7h3.4-.6z" fill="white"/>
                  </svg>
                  <svg className="w-10 h-6" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="48" height="32" rx="4" fill="#EB001B"/>
                    <circle cx="18" cy="16" r="9" fill="#FF5F00"/>
                    <circle cx="30" cy="16" r="9" fill="#F79E1B"/>
                    <path d="M24 9.5c-1.8 1.5-3 3.8-3 6.5s1.2 5 3 6.5c1.8-1.5 3-3.8 3-6.5s-1.2-5-3-6.5z" fill="#FF5F00"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; {currentYear} MOJADOO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
