"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, User, Mail, Phone, MapPin, Building } from "lucide-react"

const leadFormSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  city: z.string().min(2, "Please enter your city"),
  country: z.string().min(2, "Please enter your country"),
  isBroker: z.enum(["yes", "no"]),
  hearAboutUs: z.string().min(2, "Please tell us how you heard about us"),
  callbackRequest: z.boolean().optional(),
})

type LeadFormData = z.infer<typeof leadFormSchema>

export function LeadGenerationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    // watch,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      isBroker: "no",
      callbackRequest: false,
    }
  })

  // const callbackRequest = watch("callbackRequest")

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true)
    
    try {
      // Transform data to match API schema
      const apiData = {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone,
        propertyType: 'bungalow' as const, // Default, can be made dynamic
        budget: undefined,
        isBroker: data.isBroker,
        callbackRequest: data.callbackRequest || false,
        message: `City: ${data.city}, Country: ${data.country}, Heard about us: ${data.hearAboutUs}`,
        source: 'website'
      }

      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(apiData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Failed to submit form')
      }

      const result = await response.json()
      console.log("Lead submitted successfully:", result)
      setIsSubmitted(true)
      reset()
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000)
    } catch (error) {
      console.error("Error submitting form:", error)
      // You could add error state handling here
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card className="w-full max-w-lg mx-auto">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
            <h3 className="text-xl font-semibold">Registration Successful!</h3>
            <p className="text-muted-foreground">
              Thank you for your interest in Chouhan Park View. Our team will contact you soon with more information.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-lg mx-auto">
      <CardHeader>
        <CardTitle className="text-center">Register Your Interest</CardTitle>
        <p className="text-center text-muted-foreground">
          Get exclusive updates and early access to Chouhan Park View
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="firstName"
                  {...register("firstName")}
                  placeholder="First name"
                  className="pl-10"
                />
              </div>
              {errors.firstName && (
                <p className="text-sm text-red-500">{errors.firstName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                {...register("lastName")}
                placeholder="Last name"
              />
              {errors.lastName && (
                <p className="text-sm text-red-500">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                {...register("email")}
                placeholder="your.email@example.com"
                className="pl-10"
              />
            </div>
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="phone"
                type="tel"
                {...register("phone")}
                placeholder="+91 98765 43210"
                className="pl-10"
              />
            </div>
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone.message}</p>
            )}
          </div>

          {/* Location */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="city"
                  {...register("city")}
                  placeholder="Your city"
                  className="pl-10"
                />
              </div>
              {errors.city && (
                <p className="text-sm text-red-500">{errors.city.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="country">Country</Label>
              <Input
                id="country"
                {...register("country")}
                placeholder="Your country"
              />
              {errors.country && (
                <p className="text-sm text-red-500">{errors.country.message}</p>
              )}
            </div>
          </div>

          {/* Broker Status */}
          <div className="space-y-2">
            <Label>Are you a Broker?</Label>
            <Select onValueChange={(value) => setValue("isBroker", value as "yes" | "no")}>
              <SelectTrigger>
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no">No, I&apos;m a direct buyer</SelectItem>
                <SelectItem value="yes">Yes, I&apos;m a broker</SelectItem>
              </SelectContent>
            </Select>
            {errors.isBroker && (
              <p className="text-sm text-red-500">{errors.isBroker.message}</p>
            )}
          </div>

          {/* How did you hear about us */}
          <div className="space-y-2">
            <Label htmlFor="hearAboutUs">How did you hear about us?</Label>
            <Input
              id="hearAboutUs"
              {...register("hearAboutUs")}
              placeholder="Social media, referral, advertisement, etc."
            />
            {errors.hearAboutUs && (
              <p className="text-sm text-red-500">{errors.hearAboutUs.message}</p>
            )}
          </div>

          {/* Callback Request */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="callbackRequest"
              {...register("callbackRequest")}
              className="rounded border-gray-300"
            />
            <Label htmlFor="callbackRequest" className="text-sm">
              I would like to receive a callback from the sales team
            </Label>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                Registering...
              </>
            ) : (
              <>
                <Building className="h-4 w-4 mr-2" />
                Register Interest
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
