import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Bed, Bath, Square } from "lucide-react"

interface PropertyCardProps {
  id: string
  title: string
  price: string
  location: string
  image: string
  bedrooms?: number
  bathrooms?: number
  area?: string
  type: "bungalow" | "plot" | "flat" | "commercial"
  status?: "available" | "sold" | "reserved"
}

export function PropertyCard({
  title,
  price,
  location,
  image,
  bedrooms,
  bathrooms,
  area,
  type,
  status = "available"
}: PropertyCardProps) {
  const statusColors = {
    available: "bg-green-100 text-green-800",
    sold: "bg-red-100 text-red-800",
    reserved: "bg-yellow-100 text-yellow-800"
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
          <div className="absolute top-2 left-2">
            <Badge className={statusColors[status]}>
              {status}
            </Badge>
          </div>
          <div className="absolute top-2 right-2">
            <Badge variant="secondary">
              {type}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h3>
        <div className="flex items-center text-muted-foreground mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{location}</span>
        </div>
        
        {(bedrooms || bathrooms || area) && (
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
            {bedrooms && (
              <div className="flex items-center">
                <Bed className="h-4 w-4 mr-1" />
                <span>{bedrooms}</span>
              </div>
            )}
            {bathrooms && (
              <div className="flex items-center">
                <Bath className="h-4 w-4 mr-1" />
                <span>{bathrooms}</span>
              </div>
            )}
            {area && (
              <div className="flex items-center">
                <Square className="h-4 w-4 mr-1" />
                <span>{area}</span>
              </div>
            )}
          </div>
        )}
        
        <div className="text-2xl font-bold text-primary mb-3">
          {price}
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" variant="outline">
          View Details
        </Button>
      </CardFooter>
    </Card>
  )
}
