import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Contact form validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters')
})

// POST - Submit contact form
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate the request body
    const validatedData = contactSchema.parse(body)
    
    // In a real application, you would save this to a database
    // For now, we'll just log it and return success
    console.log('New contact form submitted:', {
      ...validatedData,
      timestamp: new Date().toISOString(),
      ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    })
    
    // Simulate database save
    const contactId = `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    // In production, you would:
    // 1. Save to database
    // 2. Send email to admin
    // 3. Send auto-reply to customer
    // 4. Add to support ticket system
    
    return NextResponse.json({
      success: true,
      message: 'Contact form submitted successfully',
      contactId,
      data: validatedData
    }, { status: 201 })
    
  } catch (error) {
    console.error('Contact form submission error:', error)
    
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

// GET - Retrieve contact messages (for admin purposes)
export async function GET() {
  try {
    // In a real application, you would fetch from database
    // For now, return mock data
    const mockContacts = [
      {
        id: 'contact_1',
        name: 'Alice Johnson',
        email: 'alice@example.com',
        phone: '+91 98765 43212',
        subject: 'Property Inquiry',
        message: 'I am interested in learning more about your bungalow collection.',
        createdAt: new Date().toISOString()
      },
      {
        id: 'contact_2',
        name: 'Bob Wilson',
        email: 'bob@example.com',
        phone: '+91 98765 43213',
        subject: 'Site Visit Request',
        message: 'I would like to schedule a site visit for this weekend.',
        createdAt: new Date().toISOString()
      }
    ]
    
    return NextResponse.json({
      success: true,
      contacts: mockContacts,
      total: mockContacts.length
    })
    
  } catch (error) {
    console.error('Error fetching contacts:', error)
    return NextResponse.json({
      success: false,
      message: 'Internal server error'
    }, { status: 500 })
  }
}
