import { MainNavigation } from "@/components/navigation/MainNavigation"
import { Footer } from "@/components/navigation/Footer"
import { ScrollToTop } from "@/components/layout/ScrollToTop"
import { LeadGenerationForm } from "@/components/forms/LeadGenerationForm"

export default function RegisterPage() {
  return (
    <div className="min-h-screen">
      <MainNavigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Register Your Interest</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Be the first to know about our latest offers and exclusive updates for Chouhan Park View.
          </p>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LeadGenerationForm />
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  )
}
