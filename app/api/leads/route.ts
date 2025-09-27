import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Lead form validation schema
const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  propertyType: z.enum(['bungalow', 'plot', 'flat', 'commercial']),
  budget: z.string().optional(),
  isBroker: z.enum(['yes', 'no']),
  callbackRequest: z.boolean(),
  message: z.string().optional(),
  source: z.string().default('website')
})


// POST - Create new lead
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate the request body
    const validatedData = leadSchema.parse(body)
    
    // In a real application, you would save this to a database
    // For now, we'll just log it and return success
    console.log('New lead received:', {
      ...validatedData,
      timestamp: new Date().toISOString(),
      ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    })
    
    // Simulate database save
    const leadId = `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    // In production, you would:
    // 1. Save to MongoDB/PostgreSQL
    // 2. Send email notifications
    // 3. Add to CRM system
    // 4. Trigger follow-up workflows
    
    return NextResponse.json({
      success: true,
      message: 'Lead submitted successfully',
      leadId,
      data: validatedData
    }, { status: 201 })
    
  } catch (error) {
    console.error('Lead submission error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json({
        success: false,
        message: 'Validation error',
        errors: error.issues
      }, { status: 400 })
    }
    
    return NextResponse.json({
      success: false,
      message: 'Internal server error'
    }, { status: 500 })
  }
}

// GET - Retrieve leads (for admin purposes)
export async function GET() {
  try {
    // In a real application, you would fetch from database
    // For now, return mock data
    const mockLeads = [
      {
        id: 'lead_1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+91 98765 43210',
        propertyType: 'bungalow',
        budget: '1-2 Cr',
        isBroker: 'no',
        callbackRequest: true,
        message: 'Interested in Type A bungalow',
        source: 'website',
        createdAt: new Date().toISOString()
      },
      {
        id: 'lead_2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+91 98765 43211',
        propertyType: 'flat',
        budget: '50-75 Lac',
        isBroker: 'yes',
        callbackRequest: false,
        message: 'Looking for investment opportunities',
        source: 'website',
        createdAt: new Date().toISOString()
      }
    ]
    
    return NextResponse.json({
      success: true,
      leads: mockLeads,
      total: mockLeads.length
    })
    
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json({
      success: false,
      message: 'Internal server error'
    }, { status: 500 })
  }
}
