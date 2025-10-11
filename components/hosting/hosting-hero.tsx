import { AnimatedHero } from "@/components/animated-hero"
import { Button } from "@/components/ui/button"

export function HostingHero() {
  return (
    <AnimatedHero 
      title="Premium Web Hosting" 
      subtitle="Reliable & Scalable Solutions"
      description="Enterprise-grade hosting infrastructure with guaranteed 99.9% uptime, lightning-fast performance, and 24/7 expert support"
    >
      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
        <Button className="bg-white hover:bg-gray-100 text-black font-medium px-8 py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all">
          View Hosting Plans
        </Button>
        <Button variant="outline" className="border-2 border-white text-black bg-white hover:bg-gray-100 hover:text-black font-medium px-8 py-3 rounded-lg transform hover:scale-105 transition-all">
          Free Migration
        </Button>
      </div>
    </AnimatedHero>
  )
}
