import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { LinksHero } from "@/components/links/links-hero"
import { LinksDirectory } from "@/components/links/links-directory"
import { LinksCategories } from "@/components/links/links-categories"
import { LinksSubmission } from "@/components/links/links-submission"

export default function LinksPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <LinksHero />
        <LinksDirectory />
        <LinksCategories />
        <LinksSubmission />
      </main>
      <Footer />
    </div>
  )
}
