"use client"

import { useState, useEffect } from "react"
import { MainNavigation } from "@/components/navigation/MainNavigation"
import { Footer } from "@/components/navigation/Footer"
import { ScrollToTop } from "@/components/layout/ScrollToTop"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LoadingSpinner } from "@/components/layout/LoadingSpinner"
import { User, Mail, Phone, Building, Calendar, MessageSquare } from "lucide-react"

interface Lead {
  id: string
  name: string
  email: string
  phone: string
  propertyType: string
  budget?: string
  isBroker: string
  callbackRequest: boolean
  message?: string
  source: string
  createdAt: string
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchLeads()
  }, [])

  const fetchLeads = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/leads')
      
      if (!response.ok) {
        throw new Error('Failed to fetch leads')
      }
      
      const data = await response.json()
      setLeads(data.leads || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const getPropertyTypeColor = (type: string) => {
    switch (type) {
      case 'bungalow':
        return 'bg-blue-100 text-blue-800'
      case 'flat':
        return 'bg-green-100 text-green-800'
      case 'plot':
        return 'bg-yellow-100 text-yellow-800'
      case 'commercial':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-red-500 mb-4">{error}</p>
            <Button onClick={fetchLeads}>Retry</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <MainNavigation />
      
      <main className="container mx-auto px-4 py-16">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Lead Management</h1>
          <p className="text-lg text-gray-600">View and manage all leads from the website</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center">
                <User className="h-8 w-8 text-primary mr-3" />
                <div>
                  <p className="text-2xl font-bold">{leads.length}</p>
                  <p className="text-sm text-gray-600">Total Leads</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center">
                <Building className="h-8 w-8 text-primary mr-3" />
                <div>
                  <p className="text-2xl font-bold">
                    {leads.filter(lead => lead.propertyType === 'bungalow').length}
                  </p>
                  <p className="text-sm text-gray-600">Bungalow Inquiries</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center">
                <Phone className="h-8 w-8 text-primary mr-3" />
                <div>
                  <p className="text-2xl font-bold">
                    {leads.filter(lead => lead.callbackRequest).length}
                  </p>
                  <p className="text-sm text-gray-600">Callback Requests</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center">
                <MessageSquare className="h-8 w-8 text-primary mr-3" />
                <div>
                  <p className="text-2xl font-bold">
                    {leads.filter(lead => lead.isBroker === 'yes').length}
                  </p>
                  <p className="text-sm text-gray-600">Broker Inquiries</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leads Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Leads</CardTitle>
          </CardHeader>
          <CardContent>
            {leads.length === 0 ? (
              <div className="text-center py-8">
                <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No leads found</p>
              </div>
            ) : (
              <div className="space-y-4">
                {leads.map((lead) => (
                  <Card key={lead.id} className="border-l-4 border-l-primary">
                    <CardContent className="pt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <div className="flex items-center mb-2">
                            <User className="h-4 w-4 text-gray-500 mr-2" />
                            <span className="font-semibold">{lead.name}</span>
                          </div>
                          <div className="flex items-center mb-2">
                            <Mail className="h-4 w-4 text-gray-500 mr-2" />
                            <span className="text-sm text-gray-600">{lead.email}</span>
                          </div>
                          <div className="flex items-center">
                            <Phone className="h-4 w-4 text-gray-500 mr-2" />
                            <span className="text-sm text-gray-600">{lead.phone}</span>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex items-center mb-2">
                            <Building className="h-4 w-4 text-gray-500 mr-2" />
                            <Badge className={getPropertyTypeColor(lead.propertyType)}>
                              {lead.propertyType}
                            </Badge>
                          </div>
                          {lead.budget && (
                            <p className="text-sm text-gray-600 mb-2">
                              Budget: {lead.budget}
                            </p>
                          )}
                          <div className="flex gap-2">
                            <Badge variant={lead.isBroker === 'yes' ? 'default' : 'secondary'}>
                              {lead.isBroker === 'yes' ? 'Broker' : 'Direct Buyer'}
                            </Badge>
                            {lead.callbackRequest && (
                              <Badge variant="outline" className="text-orange-600 border-orange-600">
                                Callback Requested
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex items-center mb-2">
                            <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                            <span className="text-sm text-gray-600">
                              {formatDate(lead.createdAt)}
                            </span>
                          </div>
                          <Badge variant="outline">
                            Source: {lead.source}
                          </Badge>
                        </div>
                        
                        <div>
                          {lead.message && (
                            <div>
                              <p className="text-sm font-medium text-gray-700 mb-1">Message:</p>
                              <p className="text-sm text-gray-600 line-clamp-3">
                                {lead.message}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  )
}
