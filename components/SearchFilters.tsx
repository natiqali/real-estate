'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Search, 
  Filter, 
  MapPin, 
  DollarSign, 
  Bed, 
  Bath,
  Square,
  ChevronDown,
  X
} from 'lucide-react'

interface Filters {
  type: string
  status: string
  minPrice: string
  maxPrice: string
  bedrooms: string
  location: string
}

interface SearchFiltersProps {
  filters: Filters
  onFiltersChange: (filters: Filters) => void
}

export default function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const propertyTypes = [
    { value: '', label: 'All Types' },
    { value: 'house', label: 'House' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'condo', label: 'Condo' },
    { value: 'townhouse', label: 'Townhouse' },
    { value: 'land', label: 'Land' },
    { value: 'commercial', label: 'Commercial' },
  ]

  const propertyStatus = [
    { value: '', label: 'All Status' },
    { value: 'for-sale', label: 'For Sale' },
    { value: 'for-rent', label: 'For Rent' },
    { value: 'sold', label: 'Sold' },
    { value: 'rented', label: 'Rented' },
  ]

  const bedroomOptions = [
    { value: '', label: 'Any Bedrooms' },
    { value: '1', label: '1 Bedroom' },
    { value: '2', label: '2 Bedrooms' },
    { value: '3', label: '3 Bedrooms' },
    { value: '4', label: '4 Bedrooms' },
    { value: '5+', label: '5+ Bedrooms' },
  ]

  const priceRanges = [
    { value: '', label: 'Any Price' },
    { value: '0-100000', label: 'Under $100,000' },
    { value: '100000-200000', label: '$100,000 - $200,000' },
    { value: '200000-300000', label: '$200,000 - $300,000' },
    { value: '300000-400000', label: '$300,000 - $400,000' },
    { value: '400000-500000', label: '$400,000 - $500,000' },
    { value: '500000+', label: 'Over $500,000' },
  ]

  const handleFilterChange = (key: keyof Filters, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    })
  }

  const clearFilters = () => {
    onFiltersChange({
      type: '',
      status: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      location: '',
    })
  }

  const hasActiveFilters = Object.values(filters).some(value => value !== '')

  return (
    <div className="search-filter">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Search Filters</h3>
        <div className="flex items-center space-x-2">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center text-sm text-gray-600 hover:text-gray-900"
            >
              <X className="w-4 h-4 mr-1" />
              Clear All
            </button>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center text-sm text-primary-600 hover:text-primary-700"
          >
            <Filter className="w-4 h-4 mr-1" />
            {isExpanded ? 'Hide' : 'Show'} Advanced
            <ChevronDown 
              className={`w-4 h-4 ml-1 transition-transform ${
                isExpanded ? 'rotate-180' : ''
              }`} 
            />
          </button>
        </div>
      </div>

      {/* Basic Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        {/* Location */}
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Location"
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Property Type */}
        <div className="relative">
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
            className="input-field appearance-none"
          >
            {propertyTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        {/* Status */}
        <div className="relative">
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="input-field appearance-none"
          >
            {propertyStatus.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        {/* Bedrooms */}
        <div className="relative">
          <Bed className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={filters.bedrooms}
            onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
            className="input-field pl-10 appearance-none"
          >
            {bedroomOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Advanced Filters */}
      <motion.div
        initial={false}
        animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price Range
            </label>
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="input-field pl-8"
                />
              </div>
              <div className="relative flex-1">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="input-field pl-8"
                />
              </div>
            </div>
          </div>

          {/* Quick Price Ranges */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quick Price Ranges
            </label>
            <select
              onChange={(e) => {
                const [min, max] = e.target.value.split('-')
                handleFilterChange('minPrice', min || '')
                handleFilterChange('maxPrice', max || '')
              }}
              className="input-field"
            >
              {priceRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          {/* Additional Features */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Features
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded text-primary-600" />
                <span className="text-sm text-gray-700">Pool</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded text-primary-600" />
                <span className="text-sm text-gray-700">Garage</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded text-primary-600" />
                <span className="text-sm text-gray-700">Garden</span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded text-primary-600" />
                <span className="text-sm text-gray-700">Furnished</span>
              </label>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search Button */}
      <div className="mt-6">
        <button className="w-full btn-primary flex items-center justify-center">
          <Search className="w-4 h-4 mr-2" />
          Search Properties
        </button>
      </div>
    </div>
  )
}
