import { AnimatedHero } from "@/components/animated-hero"
import { Button } from "@/components/ui/button"

export function CybersecurityHero() {
  return (
    <AnimatedHero 
      title="Enterprise Cybersecurity" 
      subtitle="Advanced Protection Solutions"
      description="Comprehensive security services to safeguard your business from evolving cyber threats and ensure regulatory compliance"
    >
      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
        <Button className="bg-white hover:bg-gray-100 text-black font-medium px-8 py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all">
          Get Security Assessment
        </Button>
        <Button variant="outline" className="border-2 border-white text-black bg-white hover:bg-gray-100 hover:text-black font-medium px-8 py-3 rounded-lg transform hover:scale-105 transition-all">
          View Services
        </Button>
      </div>
    </AnimatedHero>
  )
}
