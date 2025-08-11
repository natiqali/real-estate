import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Property from '@/models/Property'
import User from '@/models/User'

export async function GET(request: NextRequest) {
  try {
    await dbConnect()

    // Fetch featured properties with agent information
    const featuredProperties = await Property.find({
      isFeatured: true,
      isActive: true,
    })
    .populate('agent', 'name avatar')
    .sort({ createdAt: -1 })
    .limit(6)
    .lean()

    // Add mock data for demonstration if no properties exist
    if (featuredProperties.length === 0) {
      const mockProperties = [
        {
          _id: '1',
          title: 'Modern Downtown Apartment',
          description: 'Beautiful 2-bedroom apartment in the heart of downtown with stunning city views.',
          type: 'apartment',
          status: 'for-sale',
          price: 450000,
          location: {
            address: '123 Main St',
            city: 'New York',
            state: 'NY',
            country: 'USA',
            zipCode: '10001',
            coordinates: { lat: 40.7128, lng: -74.0060 }
          },
          features: {
            bedrooms: 2,
            bathrooms: 2,
            squareFeet: 1200,
            yearBuilt: 2020,
            parkingSpaces: 1,
            garage: true,
            pool: false,
            garden: false,
            balcony: true,
            elevator: true,
            furnished: false,
            petFriendly: true
          },
          amenities: ['Gym', 'Pool', 'Parking', 'Security'],
          images: [
            'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop'
          ],
          virtualTourUrl: 'https://example.com/virtual-tour-1',
          isFeatured: true,
          isActive: true,
          views: 1250,
          agent: {
            _id: 'agent1',
            name: 'Sarah Johnson',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
          },
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          _id: '2',
          title: 'Luxury Family Home',
          description: 'Spacious 4-bedroom family home with a beautiful garden and modern amenities.',
          type: 'house',
          status: 'for-sale',
          price: 850000,
          location: {
            address: '456 Oak Ave',
            city: 'Los Angeles',
            state: 'CA',
            country: 'USA',
            zipCode: '90210',
            coordinates: { lat: 34.0522, lng: -118.2437 }
          },
          features: {
            bedrooms: 4,
            bathrooms: 3,
            squareFeet: 2800,
            yearBuilt: 2018,
            parkingSpaces: 2,
            garage: true,
            pool: true,
            garden: true,
            balcony: false,
            elevator: false,
            furnished: false,
            petFriendly: true
          },
          amenities: ['Pool', 'Garden', 'Garage', 'Security System'],
          images: [
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop'
          ],
          virtualTourUrl: 'https://example.com/virtual-tour-2',
          isFeatured: true,
          isActive: true,
          views: 2100,
          agent: {
            _id: 'agent2',
            name: 'Michael Chen',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
          },
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          _id: '3',
          title: 'Cozy Studio in Trendy District',
          description: 'Perfect starter home or investment property in a vibrant neighborhood.',
          type: 'apartment',
          status: 'for-rent',
          price: 1800,
          location: {
            address: '789 Pine St',
            city: 'San Francisco',
            state: 'CA',
            country: 'USA',
            zipCode: '94102',
            coordinates: { lat: 37.7749, lng: -122.4194 }
          },
          features: {
            bedrooms: 1,
            bathrooms: 1,
            squareFeet: 650,
            yearBuilt: 2019,
            parkingSpaces: 0,
            garage: false,
            pool: false,
            garden: false,
            balcony: true,
            elevator: true,
            furnished: true,
            petFriendly: false
          },
          amenities: ['Furnished', 'Balcony', 'Gym', 'Laundry'],
          images: [
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop'
          ],
          virtualTourUrl: 'https://example.com/virtual-tour-3',
          isFeatured: true,
          isActive: true,
          views: 890,
          agent: {
            _id: 'agent3',
            name: 'Emily Rodriguez',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
          },
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]

      return NextResponse.json(mockProperties)
    }

    return NextResponse.json(featuredProperties)
  } catch (error) {
    console.error('Error fetching featured properties:', error)
    return NextResponse.json(
      { error: 'Failed to fetch featured properties' },
      { status: 500 }
    )
  }
}
