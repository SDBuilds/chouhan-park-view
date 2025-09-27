import { MainNavigation } from "@/components/navigation/MainNavigation"
import { Footer } from "@/components/navigation/Footer"
import { ScrollToTop } from "@/components/layout/ScrollToTop"
import { PropertyCard } from "@/components/property/PropertyCard"
import { CallToAction } from "@/components/layout/CallToAction"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Home, Bed, Bath, Car, TreePine, Shield } from "lucide-react"

export default function BungalowsPage() {
  const bungalowTypes = [
    {
      id: "1",
      title: "Luxury Bungalow - Type A",
      price: "₹1.2 Cr",
      location: "Sector 1, Bhilai",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop",
      bedrooms: 4,
      bathrooms: 3,
      area: "2500 sq ft",
      type: "bungalow" as const,
      status: "available" as const,
    },
    {
      id: "2",
      title: "Premium Bungalow - Type B",
      price: "₹1.5 Cr",
      location: "Sector 2, Bhilai",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop",
      bedrooms: 5,
      bathrooms: 4,
      area: "3000 sq ft",
      type: "bungalow" as const,
      status: "available" as const,
    },
    {
      id: "3",
      title: "Executive Bungalow - Type C",
      price: "₹1.8 Cr",
      location: "Sector 3, Bhilai",
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&h=300&fit=crop",
      bedrooms: 6,
      bathrooms: 5,
      area: "3500 sq ft",
      type: "bungalow" as const,
      status: "reserved" as const,
    },
  ]

  return (
    <div className="min-h-screen">
      <MainNavigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Bungalow Collection</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Experience luxury living in our premium bungalows designed for modern families.
          </p>
        </div>
      </section>

      {/* Bungalow Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Bungalows?</h2>
            <p className="text-lg text-gray-600">Premium features for luxury living</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Home className="h-5 w-5 mr-2 text-primary" />
                  Spacious Design
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Generous floor plans with ample living space and natural light</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Car className="h-5 w-5 mr-2 text-primary" />
                  Private Parking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Covered parking for multiple vehicles with security</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TreePine className="h-5 w-5 mr-2 text-primary" />
                  Private Garden
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Personal garden space for relaxation and outdoor activities</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-primary" />
                  24/7 Security
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Round-the-clock security with CCTV surveillance</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bed className="h-5 w-5 mr-2 text-primary" />
                  Master Suites
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Luxurious master bedrooms with attached bathrooms</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bath className="h-5 w-5 mr-2 text-primary" />
                  Premium Fittings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">High-quality bathroom and kitchen fittings included</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Available Bungalows */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Available Bungalows</h2>
            <p className="text-lg text-gray-600">Choose from our premium collection</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bungalowTypes.map((bungalow) => (
              <PropertyCard key={bungalow.id} {...bungalow} />
            ))}
          </div>
        </div>
      </section>

      {/* Bungalow Specifications */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Bungalow Specifications</h2>
            <p className="text-lg text-gray-600">Detailed specifications for all bungalow types</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Type A - Luxury</CardTitle>
                <Badge className="w-fit mx-auto">₹1.2 Cr</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Bedrooms:</span>
                  <span className="font-semibold">4</span>
                </div>
                <div className="flex justify-between">
                  <span>Bathrooms:</span>
                  <span className="font-semibold">3</span>
                </div>
                <div className="flex justify-between">
                  <span>Area:</span>
                  <span className="font-semibold">2500 sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Parking:</span>
                  <span className="font-semibold">2 Cars</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Type B - Premium</CardTitle>
                <Badge className="w-fit mx-auto">₹1.5 Cr</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Bedrooms:</span>
                  <span className="font-semibold">5</span>
                </div>
                <div className="flex justify-between">
                  <span>Bathrooms:</span>
                  <span className="font-semibold">4</span>
                </div>
                <div className="flex justify-between">
                  <span>Area:</span>
                  <span className="font-semibold">3000 sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Parking:</span>
                  <span className="font-semibold">3 Cars</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Type C - Executive</CardTitle>
                <Badge className="w-fit mx-auto">₹1.8 Cr</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Bedrooms:</span>
                  <span className="font-semibold">6</span>
                </div>
                <div className="flex justify-between">
                  <span>Bathrooms:</span>
                  <span className="font-semibold">5</span>
                </div>
                <div className="flex justify-between">
                  <span>Area:</span>
                  <span className="font-semibold">3500 sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Parking:</span>
                  <span className="font-semibold">4 Cars</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CallToAction
            title="Ready to Own Your Dream Bungalow?"
            description="Contact our sales team to schedule a site visit and explore our premium bungalow collection."
            primaryButtonText="Schedule Site Visit"
            primaryButtonLink="/contact"
            secondaryButtonText="Download Brochure"
            secondaryButtonLink="/contact"
            variant="contact"
          />
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  )
}
