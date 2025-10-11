import { AnimatedHero } from "@/components/animated-hero"
import { Button } from "@/components/ui/button"

export function DomainHero() {
  return (
    <AnimatedHero 
      title="Domain Services" 
      subtitle="Professional Registration & Management"
      description="Secure your brand identity with our comprehensive domain registration, transfer, and management services"
    >
      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
        <Button className="bg-white hover:bg-gray-100 text-black font-medium px-8 py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all">
          Search Domains
        </Button>
        <Button variant="outline" className="border-2 border-white text-black bg-white hover:bg-gray-100 hover:text-black font-medium px-8 py-3 rounded-lg transform hover:scale-105 transition-all">
          Transfer Domain
        </Button>
      </div>
    </AnimatedHero>
  )
}
