import mongoose, { Schema, Document } from 'mongoose'

export interface IProperty extends Document {
  title: string
  description: string
  type: 'house' | 'apartment' | 'condo' | 'townhouse' | 'land' | 'commercial'
  status: 'for-sale' | 'for-rent' | 'sold' | 'rented'
  price: number
  priceType: 'fixed' | 'negotiable' | 'auction'
  location: {
    address: string
    city: string
    state: string
    country: string
    zipCode: string
    coordinates: {
      lat: number
      lng: number
    }
  }
  features: {
    bedrooms: number
    bathrooms: number
    squareFeet: number
    lotSize?: number
    yearBuilt?: number
    parkingSpaces?: number
    garage?: boolean
    pool?: boolean
    garden?: boolean
    balcony?: boolean
    elevator?: boolean
    furnished?: boolean
    petFriendly?: boolean
  }
  amenities: string[]
  images: string[]
  virtualTourUrl?: string
  agent: mongoose.Types.ObjectId
  isFeatured: boolean
  isActive: boolean
  views: number
  favorites: mongoose.Types.ObjectId[]
  createdAt: Date
  updatedAt: Date
}

const propertySchema = new Schema<IProperty>({
  title: {
    type: String,
    required: [true, 'Property title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters'],
  },
  description: {
    type: String,
    required: [true, 'Property description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters'],
  },
  type: {
    type: String,
    enum: ['house', 'apartment', 'condo', 'townhouse', 'land', 'commercial'],
    required: [true, 'Property type is required'],
  },
  status: {
    type: String,
    enum: ['for-sale', 'for-rent', 'sold', 'rented'],
    required: [true, 'Property status is required'],
  },
  price: {
    type: Number,
    required: [true, 'Property price is required'],
    min: [0, 'Price cannot be negative'],
  },
  priceType: {
    type: String,
    enum: ['fixed', 'negotiable', 'auction'],
    default: 'fixed',
  },
  location: {
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true,
    },
    zipCode: {
      type: String,
      required: [true, 'ZIP code is required'],
      trim: true,
    },
    coordinates: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
  },
  features: {
    bedrooms: {
      type: Number,
      required: [true, 'Number of bedrooms is required'],
      min: [0, 'Bedrooms cannot be negative'],
    },
    bathrooms: {
      type: Number,
      required: [true, 'Number of bathrooms is required'],
      min: [0, 'Bathrooms cannot be negative'],
    },
    squareFeet: {
      type: Number,
      required: [true, 'Square footage is required'],
      min: [0, 'Square footage cannot be negative'],
    },
    lotSize: {
      type: Number,
      min: [0, 'Lot size cannot be negative'],
    },
    yearBuilt: {
      type: Number,
      min: [1800, 'Year built must be after 1800'],
    },
    parkingSpaces: {
      type: Number,
      min: [0, 'Parking spaces cannot be negative'],
    },
    garage: { type: Boolean, default: false },
    pool: { type: Boolean, default: false },
    garden: { type: Boolean, default: false },
    balcony: { type: Boolean, default: false },
    elevator: { type: Boolean, default: false },
    furnished: { type: Boolean, default: false },
    petFriendly: { type: Boolean, default: false },
  },
  amenities: [{
    type: String,
    trim: true,
  }],
  images: [{
    type: String,
    required: [true, 'At least one image is required'],
  }],
  virtualTourUrl: {
    type: String,
  },
  agent: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Agent is required'],
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  views: {
    type: Number,
    default: 0,
  },
  favorites: [{
    type: Schema.Types.ObjectId,
    ref: 'User',
  }],
}, {
  timestamps: true,
})

// Create indexes for better search performance
propertySchema.index({ 'location.city': 1, 'location.state': 1 })
propertySchema.index({ price: 1 })
propertySchema.index({ type: 1, status: 1 })
propertySchema.index({ 'features.bedrooms': 1, 'features.bathrooms': 1 })
propertySchema.index({ isFeatured: 1, isActive: 1 })
propertySchema.index({ 
  title: 'text', 
  description: 'text',
  'location.address': 'text',
  'location.city': 'text'
})

export default mongoose.models.Property || mongoose.model<IProperty>('Property', propertySchema)
