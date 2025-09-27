import { MainNavigation } from "@/components/navigation/MainNavigation"
import { Footer } from "@/components/navigation/Footer"
import { ScrollToTop } from "@/components/layout/ScrollToTop"
import { PropertyCard } from "@/components/property/PropertyCard"
import { CallToAction } from "@/components/layout/CallToAction"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, Store, Car, Shield, Wifi, Users, MapPin, TrendingUp } from "lucide-react"

export default function CommercialPage() {
  const commercialTypes = [
    {
      id: "1",
      title: "Retail Shop - Ground Floor",
      price: "₹25 L",
      location: "Sector 1, Bhilai",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
      area: "500 sq ft",
      type: "commercial" as const,
      status: "available" as const,
    },
    {
      id: "2",
      title: "Office Space - 2nd Floor",
      price: "₹35 L",
      location: "Sector 2, Bhilai",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
      area: "800 sq ft",
      type: "commercial" as const,
      status: "available" as const,
    },
    {
      id: "3",
      title: "Showroom - Prime Location",
      price: "₹45 L",
      location: "Sector 3, Bhilai",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
      area: "1200 sq ft",
      type: "commercial" as const,
      status: "reserved" as const,
    },
  ]

  return (
    <div className="min-h-screen">
      <MainNavigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Commercial Complex</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Prime commercial spaces in the heart of Bhilai City Centre for your business success.
          </p>
        </div>
      </section>

      {/* Commercial Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Commercial Spaces?</h2>
            <p className="text-lg text-gray-600">Strategic location with modern amenities for business growth</p>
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
                <p className="text-gray-600">Strategically located in Bhilai City Centre with high footfall and visibility</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2 text-primary" />
                  Modern Infrastructure
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">State-of-the-art building with modern amenities and professional design</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Car className="h-5 w-5 mr-2 text-primary" />
                  Ample Parking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Dedicated parking spaces for customers and staff with easy access</p>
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
                <p className="text-gray-600">Round-the-clock security with CCTV surveillance and access control</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wifi className="h-5 w-5 mr-2 text-primary" />
                  High-Speed Internet
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Fiber optic connectivity with high-speed internet for all businesses</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-primary" />
                  Business Community
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Network with other businesses and create valuable partnerships</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Available Commercial Spaces */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Available Commercial Spaces</h2>
            <p className="text-lg text-gray-600">Choose from our premium commercial collection</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {commercialTypes.map((space) => (
              <PropertyCard key={space.id} {...space} />
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Specifications */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Commercial Space Specifications</h2>
            <p className="text-lg text-gray-600">Detailed specifications for all commercial spaces</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Retail Shop</CardTitle>
                <Badge className="w-fit mx-auto">₹25 L</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Area:</span>
                  <span className="font-semibold">500 sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Floor:</span>
                  <span className="font-semibold">Ground Floor</span>
                </div>
                <div className="flex justify-between">
                  <span>Frontage:</span>
                  <span className="font-semibold">20 ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Parking:</span>
                  <span className="font-semibold">2 Cars</span>
                </div>
                <div className="flex justify-between">
                  <span>Power:</span>
                  <span className="font-semibold">5 KW</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Office Space</CardTitle>
                <Badge className="w-fit mx-auto">₹35 L</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Area:</span>
                  <span className="font-semibold">800 sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Floor:</span>
                  <span className="font-semibold">2nd Floor</span>
                </div>
                <div className="flex justify-between">
                  <span>Rooms:</span>
                  <span className="font-semibold">4</span>
                </div>
                <div className="flex justify-between">
                  <span>Parking:</span>
                  <span className="font-semibold">3 Cars</span>
                </div>
                <div className="flex justify-between">
                  <span>Power:</span>
                  <span className="font-semibold">8 KW</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Showroom</CardTitle>
                <Badge className="w-fit mx-auto">₹45 L</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Area:</span>
                  <span className="font-semibold">1200 sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Floor:</span>
                  <span className="font-semibold">Ground Floor</span>
                </div>
                <div className="flex justify-between">
                  <span>Frontage:</span>
                  <span className="font-semibold">30 ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Parking:</span>
                  <span className="font-semibold">5 Cars</span>
                </div>
                <div className="flex justify-between">
                  <span>Power:</span>
                  <span className="font-semibold">15 KW</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Business Benefits</h2>
            <p className="text-lg text-gray-600">Why investing in our commercial spaces is a smart choice</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-primary" />
                  High ROI Potential
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Located in the rapidly developing Bhilai City Centre, our commercial spaces offer excellent rental yields and capital appreciation potential.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Store className="h-5 w-5 mr-2 text-primary" />
                  Diverse Business Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Perfect for retail shops, offices, showrooms, restaurants, and service businesses with flexible layouts and modern amenities.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2 text-primary" />
                  Professional Environment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Modern building design with professional infrastructure, elevators, and common areas that enhance your business image.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-primary" />
                  Growing Customer Base
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Access to a growing residential community and commercial district with increasing footfall and business opportunities.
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
            title="Ready to Grow Your Business?"
            description="Contact our sales team to learn more about our commercial spaces and investment opportunities."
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
