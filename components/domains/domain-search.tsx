"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, CheckCircle, XCircle, ShoppingCart, Loader2 } from "lucide-react"

interface DomainResult {
  domain: string
  available: boolean
  price: string
  extension: string
}

export function DomainSearch() {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState<DomainResult[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchTerm.trim()) return

    setIsSearching(true)

    // Simulate API call to GoDaddy domain search
    setTimeout(() => {
      const extensions = [".com", ".net", ".org", ".io", ".co", ".biz", ".info", ".tech"]
      const results: DomainResult[] = extensions.map((ext) => ({
        domain: `${searchTerm}${ext}`,
        available: Math.random() > 0.4, // Random availability for demo
        price: ext === ".com" ? "$12.99" : ext === ".io" ? "$49.99" : ext === ".tech" ? "$39.99" : "$19.99",
        extension: ext,
      }))

      setSearchResults(results)
      setIsSearching(false)
    }, 2000)
  }

  const handleAddToCart = (domain: string) => {
    console.log(`Adding ${domain} to cart`)
    // Implement cart functionality
  }

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Find Your Perfect Domain</h2>
          <p className="text-xl text-muted-foreground">
            Search for available domains and register them instantly with our GoDaddy integration.
          </p>
        </div>

        {/* Search Form */}
        <Card className="border-primary/20 mb-8">
          <CardContent className="p-6">
            <form onSubmit={handleSearch} className="flex gap-4">
              <div className="flex-1 relative">
                <Input
                  type="text"
                  placeholder="Enter your domain name (without extension)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="text-lg h-12 pr-12"
                />
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
              <Button type="submit" size="lg" disabled={isSearching} className="px-8">
                {isSearching ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Searching...
                  </>
                ) : (
                  "Search Domains"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-xl">Search Results for "{searchTerm}"</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {searchResults.map((result, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      {result.available ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                      <span className="font-medium text-lg">{result.domain}</span>
                    </div>
                    <Badge variant={result.available ? "default" : "secondary"}>
                      {result.available ? "Available" : "Taken"}
                    </Badge>
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="text-lg font-semibold text-primary">{result.price}/year</span>
                    {result.available && (
                      <Button onClick={() => handleAddToCart(result.domain)} size="sm">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Popular Extensions */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold mb-6">Popular Domain Extensions</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { ext: ".com", price: "$12.99" },
              { ext: ".net", price: "$14.99" },
              { ext: ".org", price: "$13.99" },
              { ext: ".io", price: "$49.99" },
              { ext: ".co", price: "$29.99" },
              { ext: ".tech", price: "$39.99" },
            ].map((item, index) => (
              <div key={index} className="bg-card border border-primary/20 rounded-lg p-4 text-center">
                <div className="font-semibold text-lg">{item.ext}</div>
                <div className="text-primary font-medium">{item.price}/year</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
