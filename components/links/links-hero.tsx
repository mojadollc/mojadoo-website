import { AnimatedHero } from "@/components/animated-hero"
import { Button } from "@/components/ui/button"

export function LinksHero() {
  return (
    <AnimatedHero 
      title="Tech Resources" 
      subtitle="Curated Professional Tools"
      description="Access our carefully selected collection of industry-leading tools, resources, and solutions to enhance your business operations"
    >
      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
        <Button className="bg-white hover:bg-gray-100 text-black font-medium px-8 py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all">
          Browse Resources
        </Button>
        <Button variant="outline" className="border-2 border-white text-black bg-white hover:bg-gray-100 hover:text-black font-medium px-8 py-3 rounded-lg transform hover:scale-105 transition-all">
          Submit Link
        </Button>
      </div>
    </AnimatedHero>
  )
}
