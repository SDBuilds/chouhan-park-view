import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Phone, Mail } from "lucide-react"
import Link from "next/link"

interface CallToActionProps {
  title: string
  description: string
  primaryButtonText: string
  primaryButtonLink: string
  secondaryButtonText?: string
  secondaryButtonLink?: string
  variant?: "default" | "contact" | "register"
}

export function CallToAction({
  title,
  description,
  primaryButtonText,
  primaryButtonLink,
  secondaryButtonText,
  secondaryButtonLink,
  variant = "default"
}: CallToActionProps) {
  if (variant === "contact") {
    return (
      <Card className="bg-primary text-white">
        <CardContent className="p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">{title}</h3>
          <p className="text-lg mb-6 opacity-90">{description}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href={primaryButtonLink}>
                <Phone className="mr-2 h-5 w-5" />
                {primaryButtonText}
              </Link>
            </Button>
            
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              <Link href={secondaryButtonLink || "/contact"}>
                <Mail className="mr-2 h-5 w-5" />
                {secondaryButtonText || "Send Email"}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (variant === "register") {
    return (
      <Card className="bg-gradient-to-r from-primary to-primary/80 text-white">
        <CardContent className="p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">{title}</h3>
          <p className="text-lg mb-6 opacity-90">{description}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button asChild variant="secondary" size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href={primaryButtonLink}>
                {primaryButtonText}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            
            {secondaryButtonText && secondaryButtonLink && (
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                <Link href={secondaryButtonLink}>
                  {secondaryButtonText}
                </Link>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-gray-50">
      <CardContent className="p-8 text-center">
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-lg text-gray-600 mb-6">{description}</p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg">
            <Link href={primaryButtonLink}>
              {primaryButtonText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          
          {secondaryButtonText && secondaryButtonLink && (
            <Button asChild variant="outline" size="lg">
              <Link href={secondaryButtonLink}>
                {secondaryButtonText}
              </Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
