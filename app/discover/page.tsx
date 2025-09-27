import { MainNavigation } from "@/components/navigation/MainNavigation"
import { Footer } from "@/components/navigation/Footer"
import { ScrollToTop } from "@/components/layout/ScrollToTop"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Car, TreePine, Wifi } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Discover Chouhan Park View - Prime Location & Amenities",
  description: "Explore Chouhan Park View's prime location in Bhilai City Centre with world-class amenities, excellent connectivity, and modern infrastructure. Your perfect home awaits.",
  keywords: ["Chouhan Park View location", "Bhilai City Centre", "real estate amenities", "prime location", "connectivity"],
  openGraph: {
    title: "Discover Chouhan Park View - Prime Location & Amenities",
    description: "Explore Chouhan Park View's prime location in Bhilai City Centre with world-class amenities and excellent connectivity.",
  },
}

export default function DiscoverPage() {
  return (
    <div className="min-h-screen">
      <MainNavigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Discover Chouhan Park View</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Experience luxury living in the heart of Bhilai City Centre with world-class amenities and modern infrastructure.
          </p>
        </div>
      </section>

      {/* Vision & Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              To create a premium residential and commercial destination that sets new standards for luxury living in Bhilai City Centre.
            </p>
          </div>
        </div>
      </section>

      {/* Location & Connectivity */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Prime Location</h2>
              <p className="text-lg text-gray-600 mb-6">
                Strategically located in Bhilai City Centre, Chouhan Park View offers unparalleled connectivity and convenience.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 text-primary mr-3" />
                  <span>5 minutes from Bhilai Steel Plant</span>
                </div>
                <div className="flex items-center">
                  <Car className="h-5 w-5 text-primary mr-3" />
                  <span>10 minutes from Raipur Airport</span>
                </div>
                <div className="flex items-center">
                  <TreePine className="h-5 w-5 text-primary mr-3" />
                  <span>Close to major shopping centers</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 h-96 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                <p className="text-gray-500 font-medium">Interactive Map Coming Soon</p>
                <p className="text-sm text-gray-400 mt-2">Location: Bhilai City Centre</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Amenities</h2>
            <p className="text-lg text-gray-600">World-class facilities for modern living</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Wifi className="h-5 w-5 mr-2 text-primary" />
                  High-Speed Internet
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Fiber optic connectivity throughout the project</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TreePine className="h-5 w-5 mr-2 text-primary" />
                  Landscaped Gardens
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Beautifully designed green spaces and parks</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Car className="h-5 w-5 mr-2 text-primary" />
                  Parking Facilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Ample covered and open parking spaces</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
      <ScrollToTop />
    </div>
  )
}
