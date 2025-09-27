import { MainNavigation } from "@/components/navigation/MainNavigation"
import { Footer } from "@/components/navigation/Footer"
import { HeroSection } from "@/components/layout/HeroSection"
import { PropertyCard } from "@/components/property/PropertyCard"
import { CallToAction } from "@/components/layout/CallToAction"
import { ScrollToTop } from "@/components/layout/ScrollToTop"

export default function Home() {
  return (
    <div className="min-h-screen">
      <MainNavigation />
      
      <HeroSection
        title="Chouhan Park View"
        subtitle="Premier Real Estate in Bhilai City Centre"
        description="Experience luxury living with our premium bungalows, plots, flats, and commercial spaces. Located in the heart of Bhilai with world-class amenities and modern infrastructure."
        location="Bhilai City Centre, Chhattisgarh"
        ctaText="Explore Properties"
        ctaLink="/discover"
        backgroundImage="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=600&fit=crop"
      />

      {/* Featured Properties Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Properties</h2>
            <p className="text-lg text-gray-600">Discover our premium collection of residential and commercial properties</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PropertyCard
              id="1"
              title="Luxury Bungalow - Type A"
              price="₹1.2 Cr"
              location="Sector 1, Bhilai"
              image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop"
              bedrooms={4}
              bathrooms={3}
              area="2500 sq ft"
              type="bungalow"
              status="available"
            />
            <PropertyCard
              id="2"
              title="Premium Plot - 1200 sq yd"
              price="₹45 L"
              location="Sector 2, Bhilai"
              image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop"
              area="1200 sq yd"
              type="plot"
              status="available"
            />
            <PropertyCard
              id="3"
              title="Modern Flat - 2BHK"
              price="₹35 L"
              location="Sector 3, Bhilai"
              image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop"
              bedrooms={2}
              bathrooms={2}
              area="1200 sq ft"
              type="flat"
              status="available"
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CallToAction
            title="Ready to Make Your Dream Home a Reality?"
            description="Join hundreds of satisfied families who have chosen Chouhan Park View for their perfect home."
            primaryButtonText="Register Now"
            primaryButtonLink="/register"
            secondaryButtonText="Contact Sales"
            secondaryButtonLink="/contact"
            variant="register"
          />
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  )
}