import { MainNavigation } from "@/components/navigation/MainNavigation"
import { Footer } from "@/components/navigation/Footer"
import { ScrollToTop } from "@/components/layout/ScrollToTop"
import { PropertyCard } from "@/components/property/PropertyCard"
import { CallToAction } from "@/components/layout/CallToAction"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Square, TreePine, Car, Shield, Zap } from "lucide-react"

export default function PlotsPage() {
  const plotTypes = [
    {
      id: "1",
      title: "Premium Plot - 1200 sq yd",
      price: "₹45 L",
      location: "Sector 1, Bhilai",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop",
      area: "1200 sq yd",
      type: "plot" as const,
      status: "available" as const,
    },
    {
      id: "2",
      title: "Luxury Plot - 1500 sq yd",
      price: "₹55 L",
      location: "Sector 2, Bhilai",
      image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=400&h=300&fit=crop",
      area: "1500 sq yd",
      type: "plot" as const,
      status: "available" as const,
    },
    {
      id: "3",
      title: "Executive Plot - 2000 sq yd",
      price: "₹75 L",
      location: "Sector 3, Bhilai",
      image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&h=300&fit=crop",
      area: "2000 sq yd",
      type: "plot" as const,
      status: "reserved" as const,
    },
  ]

  return (
    <div className="min-h-screen">
      <MainNavigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Plot Collection</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Build your dream home on our premium plots in the heart of Bhilai City Centre.
          </p>
        </div>
      </section>

      {/* Plot Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Plots?</h2>
            <p className="text-lg text-gray-600">Premium location with excellent connectivity</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-primary" />
                  Prime Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Strategically located in Bhilai City Centre with excellent connectivity</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Square className="h-5 w-5 mr-2 text-primary" />
                  Various Sizes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Choose from 1200 sq yd to 2000 sq yd plots to suit your needs</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TreePine className="h-5 w-5 mr-2 text-primary" />
                  Green Environment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Well-planned layout with green spaces and landscaped areas</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Car className="h-5 w-5 mr-2 text-primary" />
                  Wide Roads
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Well-designed road network with proper drainage system</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-primary" />
                  Gated Community
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Secure gated community with 24/7 security and surveillance</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="h-5 w-5 mr-2 text-primary" />
                  All Utilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">All basic utilities including electricity, water, and sewage</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Available Plots */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Available Plots</h2>
            <p className="text-lg text-gray-600">Choose from our premium plot collection</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plotTypes.map((plot) => (
              <PropertyCard key={plot.id} {...plot} />
            ))}
          </div>
        </div>
      </section>

      {/* Plot Specifications */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Plot Specifications</h2>
            <p className="text-lg text-gray-600">Detailed specifications for all plot sizes</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Premium Plot</CardTitle>
                <Badge className="w-fit mx-auto">₹45 L</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Size:</span>
                  <span className="font-semibold">1200 sq yd</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimensions:</span>
                  <span className="font-semibold">40&apos; x 30&apos;</span>
                </div>
                <div className="flex justify-between">
                  <span>Facing:</span>
                  <span className="font-semibold">East/West</span>
                </div>
                <div className="flex justify-between">
                  <span>Road Width:</span>
                  <span className="font-semibold">30 ft</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Luxury Plot</CardTitle>
                <Badge className="w-fit mx-auto">₹55 L</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Size:</span>
                  <span className="font-semibold">1500 sq yd</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimensions:</span>
                  <span className="font-semibold">50&apos; x 30&apos;</span>
                </div>
                <div className="flex justify-between">
                  <span>Facing:</span>
                  <span className="font-semibold">North/South</span>
                </div>
                <div className="flex justify-between">
                  <span>Road Width:</span>
                  <span className="font-semibold">40 ft</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Executive Plot</CardTitle>
                <Badge className="w-fit mx-auto">₹75 L</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Size:</span>
                  <span className="font-semibold">2000 sq yd</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimensions:</span>
                  <span className="font-semibold">60&apos; x 33&apos;</span>
                </div>
                <div className="flex justify-between">
                  <span>Facing:</span>
                  <span className="font-semibold">East/West</span>
                </div>
                <div className="flex justify-between">
                  <span>Road Width:</span>
                  <span className="font-semibold">50 ft</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Investment Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Investment Benefits</h2>
            <p className="text-lg text-gray-600">Why investing in our plots is a smart choice</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>High Appreciation Potential</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Located in the rapidly developing Bhilai City Centre, our plots offer excellent appreciation potential with infrastructure development and commercial growth in the area.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Flexible Payment Options</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We offer flexible payment plans with easy EMI options, making it convenient for investors and end-users to own their dream plot.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Clear Title & Documentation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  All plots come with clear title deeds and proper documentation, ensuring hassle-free ownership and easy resale in the future.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Future Development</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  The area is planned for future development with schools, hospitals, shopping centers, and other essential amenities coming up nearby.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CallToAction
            title="Ready to Invest in Your Future?"
            description="Contact our sales team to learn more about our plot collection and investment opportunities."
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
