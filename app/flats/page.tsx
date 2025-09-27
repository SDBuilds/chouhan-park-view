import { MainNavigation } from "@/components/navigation/MainNavigation"
import { Footer } from "@/components/navigation/Footer"
import { ScrollToTop } from "@/components/layout/ScrollToTop"
import { PropertyCard } from "@/components/property/PropertyCard"
import { CallToAction } from "@/components/layout/CallToAction"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building, Square, Car, ArrowUpDown, Wifi, Shield } from "lucide-react"

export default function FlatsPage() {
  const flatTypes = [
    {
      id: "1",
      title: "Modern Flat - 2BHK",
      price: "₹35 L",
      location: "Sector 1, Bhilai",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=300&fit=crop",
      bedrooms: 2,
      bathrooms: 2,
      area: "1200 sq ft",
      type: "flat" as const,
      status: "available" as const,
    },
    {
      id: "2",
      title: "Premium Flat - 3BHK",
      price: "₹45 L",
      location: "Sector 2, Bhilai",
      image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=400&h=300&fit=crop",
      bedrooms: 3,
      bathrooms: 2,
      area: "1500 sq ft",
      type: "flat" as const,
      status: "available" as const,
    },
    {
      id: "3",
      title: "Luxury Flat - 4BHK",
      price: "₹65 L",
      location: "Sector 3, Bhilai",
      image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=400&h=300&fit=crop",
      bedrooms: 4,
      bathrooms: 3,
      area: "1800 sq ft",
      type: "flat" as const,
      status: "reserved" as const,
    },
  ]

  return (
    <div className="min-h-screen">
      <MainNavigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Flat Collection</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Modern apartments designed for contemporary living with world-class amenities.
          </p>
        </div>
      </section>

      {/* Flat Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Flats?</h2>
            <p className="text-lg text-gray-600">Modern living with premium amenities</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building className="h-5 w-5 mr-2 text-primary" />
                  Modern Design
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Contemporary architecture with spacious layouts and modern interiors</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ArrowUpDown className="h-5 w-5 mr-2 text-primary" />
                  High-Speed Elevators
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Multiple high-speed elevators for convenient access to all floors</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Car className="h-5 w-5 mr-2 text-primary" />
                  Covered Parking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Dedicated covered parking spaces for all residents</p>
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
                <p className="text-gray-600">Fiber optic connectivity with high-speed internet in all apartments</p>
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
                  <Square className="h-5 w-5 mr-2 text-primary" />
                  Spacious Layouts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Well-planned layouts with ample natural light and ventilation</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Available Flats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Available Flats</h2>
            <p className="text-lg text-gray-600">Choose from our premium flat collection</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {flatTypes.map((flat) => (
              <PropertyCard key={flat.id} {...flat} />
            ))}
          </div>
        </div>
      </section>

      {/* Flat Specifications */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Flat Specifications</h2>
            <p className="text-lg text-gray-600">Detailed specifications for all flat types</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">2BHK Modern</CardTitle>
                <Badge className="w-fit mx-auto">₹35 L</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Bedrooms:</span>
                  <span className="font-semibold">2</span>
                </div>
                <div className="flex justify-between">
                  <span>Bathrooms:</span>
                  <span className="font-semibold">2</span>
                </div>
                <div className="flex justify-between">
                  <span>Area:</span>
                  <span className="font-semibold">1200 sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Balcony:</span>
                  <span className="font-semibold">1</span>
                </div>
                <div className="flex justify-between">
                  <span>Parking:</span>
                  <span className="font-semibold">1 Car</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-center">3BHK Premium</CardTitle>
                <Badge className="w-fit mx-auto">₹45 L</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Bedrooms:</span>
                  <span className="font-semibold">3</span>
                </div>
                <div className="flex justify-between">
                  <span>Bathrooms:</span>
                  <span className="font-semibold">2</span>
                </div>
                <div className="flex justify-between">
                  <span>Area:</span>
                  <span className="font-semibold">1500 sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Balcony:</span>
                  <span className="font-semibold">2</span>
                </div>
                <div className="flex justify-between">
                  <span>Parking:</span>
                  <span className="font-semibold">1 Car</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-center">4BHK Luxury</CardTitle>
                <Badge className="w-fit mx-auto">₹65 L</Badge>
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
                  <span className="font-semibold">1800 sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span>Balcony:</span>
                  <span className="font-semibold">3</span>
                </div>
                <div className="flex justify-between">
                  <span>Parking:</span>
                  <span className="font-semibold">2 Cars</span>
                </div>
                <Button className="w-full mt-4">View Details</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Building Amenities</h2>
            <p className="text-lg text-gray-600">World-class facilities for residents</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <Building className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="font-semibold">Clubhouse</h3>
                <p className="text-sm text-gray-600">Modern clubhouse with gym and party hall</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6 text-center">
                <Square className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="font-semibold">Swimming Pool</h3>
                <p className="text-sm text-gray-600">Olympic-size swimming pool with deck</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6 text-center">
                <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="font-semibold">Security</h3>
                <p className="text-sm text-gray-600">24/7 security with CCTV surveillance</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6 text-center">
                <Car className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="font-semibold">Parking</h3>
                <p className="text-sm text-gray-600">Covered parking for all residents</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CallToAction
            title="Ready to Move into Your Dream Home?"
            description="Contact our sales team to schedule a site visit and explore our premium flat collection."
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
