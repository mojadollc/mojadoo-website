import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'MOJADOO - Cybersecurity, Web Hosting, Domain Services & Mobile App Development Philippines',
  description: 'Leading digital solutions provider in Philippines offering enterprise cybersecurity, reliable web hosting, domain registration, mobile app development, web development, and graphic design services. Trusted by 500+ businesses in Cebu and nationwide.',
  keywords: [
    'cybersecurity Philippines',
    'web hosting Philippines',
    'domain registration Philippines',
    'mobile app development Philippines',
    'mobile app development Cebu',
    'iOS app development Philippines',
    'Android app development Philippines',
    'web development Philippines',
    'graphic design Philippines',
    'IT services Philippines',
    'cloud hosting Philippines',
    'website security Philippines',
    'domain services Cebu',
    'app development company Philippines',
    'digital solutions Philippines',
    'enterprise security Philippines',
    'managed hosting Philippines',
    'SSL certificates Philippines',
    'mobile application development',
    'cross-platform app development Philippines'
  ],
  authors: [{ name: 'MOJADOO' }],
  creator: 'MOJADOO',
  publisher: 'MOJADOO',
  metadataBase: new URL('https://mojadoo.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MOJADOO - Digital Solutions Provider Philippines',
    description: 'Enterprise cybersecurity, web hosting, domain services, and mobile app development in Philippines. 99.9% uptime, 24/7 support.',
    url: 'https://mojadoo.com',
    siteName: 'MOJADOO',
    locale: 'en_PH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MOJADOO - Digital Solutions Philippines',
    description: 'Cybersecurity, hosting, domains & mobile app development services in Philippines',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-PH">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}
