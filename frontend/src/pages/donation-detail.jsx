"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import {
  ArrowLeft,
  AlertTriangle,
  Package,
  MapPin,
  Phone,
  Star,
  Clock,
  DollarSign,
  Heart,
  Users,
  Calendar,
  Truck,
} from "lucide-react"

// API Base URL
const API_BASE_URL = "http://localhost:5003/api"

// Auth token helper
const getAuthToken = () => localStorage.getItem("token")

// API request helper
const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken()
  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  }

  if (config.body && typeof config.body === "object" && !(config.body instanceof FormData)) {
    config.body = JSON.stringify(config.body)
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config)
    if (response.status === 204) return { success: true }
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || `HTTP error! status: ${response.status}`)
    return data
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error)
    throw error
  }
}

const DonationDetail = () => {
  const { id } = useParams()
  const [donation, setDonation] = useState(null)
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (id) {
      fetchDonationDetails()
    }
  }, [id])

  const fetchDonationDetails = async () => {
    try {
      setLoading(true)

      // Check if this is a product ID (for donation opportunities) or donation ID
      let donationData = null
      let productData = null

      try {
        // Try to fetch as donation first
        const donationResponse = await apiRequest(`/donations/${id}`)
        donationData = donationResponse.data?.donation
      } catch (donationError) {
        // If donation fetch fails, try as product (donation opportunity)
        try {
          const productResponse = await apiRequest(`/products/${id}`)
          productData = productResponse.data?.product
        } catch (productError) {
          throw new Error("Item not found")
        }
      }

      if (donationData) {
        setDonation(donationData)
        // If donation has product info, fetch full product details
        if (donationData.productId) {
          try {
            const productResponse = await apiRequest(
              `/products/${donationData.productId._id || donationData.productId}`,
            )
            setProduct(productResponse.data?.product)
          } catch (err) {
            console.warn("Could not fetch product details:", err)
            setProduct(donationData.productId) // Use embedded product data
          }
        }
      } else if (productData) {
        // This is a donation opportunity (product available for donation)
        setProduct(productData)
        setDonation(null)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "collected":
        return "bg-blue-100 text-blue-800"
      case "confirmed":
        return "bg-yellow-100 text-yellow-800"
      case "scheduled":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-bold">Loading details...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4 font-bold">{error}</p>
          <button
            onClick={fetchDonationDetails}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-bold"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (!donation && !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 font-bold">Item not found</p>
          <Link to="/donations" className="text-green-600 hover:text-green-700 mt-2 inline-block font-bold">
            Back to Donations
          </Link>
        </div>
      </div>
    )
  }

  // If this is just a product (donation opportunity), show product details
  if (!donation && product) {
    const daysLeft = Math.ceil((new Date(product.dates?.expiry) - new Date()) / (1000 * 60 * 60 * 24))
    const isExpiringSoon = daysLeft <= 3
    const isExpired = daysLeft < 0

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/donations" className="flex items-center text-green-600 hover:text-green-700 mb-4 font-bold">
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Donations
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Donation Opportunity</h1>
              <p className="text-gray-600 font-medium">Product available for donation</p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-bold ${
                isExpired
                  ? "bg-red-100 text-red-800"
                  : isExpiringSoon
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-green-100 text-green-800"
              }`}
            >
              {isExpired ? "Expired" : isExpiringSoon ? "Expiring Soon" : "Available"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Product Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Product Information */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Product Information</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Product Name</p>
                  <p className="font-bold">{product.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Category</p>
                  <p className="font-bold capitalize">{product.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Batch</p>
                  <p className="font-bold">{product.batch}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Quantity Available</p>
                  <p className="font-bold">
                    {product.quantity} {product.unit}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Expiry Date</p>
                  <p className="font-bold text-red-600">{new Date(product.dates?.expiry).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Days Remaining</p>
                  <p className="font-bold">{Math.max(0, daysLeft)} days</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Current Price</p>
                  <p className="font-bold">${product.price?.current || 0}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total Value</p>
                  <p className="font-bold">${((product.price?.current || 0) * (product.quantity || 0)).toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Supplier</p>
                  <p className="font-bold">{product.supplier?.name || "Unknown"}</p>
                </div>
              </div>
            </div>

            {/* Donation Potential */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">Donation Potential</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Estimated Meals</p>
                  <p className="font-bold flex items-center">
                    <Heart className="h-5 w-5 text-orange-500 mr-2" />
                    {Math.floor((product.quantity || 0) * 2.5)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Environmental Impact</p>
                  <p className="font-bold flex items-center">
                    <DollarSign className="h-5 w-5 text-green-500 mr-2" />
                    {((product.quantity || 0) * 2.1).toFixed(1)} kg CO2 saved
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Tax Benefit</p>
                  <p className="font-bold">
                    ${((product.price?.current || 0) * (product.quantity || 0) * 0.18).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Urgency Level</p>
                  <p
                    className={`font-bold ${
                      isExpired ? "text-red-600" : isExpiringSoon ? "text-orange-600" : "text-green-600"
                    }`}
                  >
                    {isExpired ? "Critical" : isExpiringSoon ? "High" : "Medium"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Actions */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  to={`/donations/create?productId=${product._id}`}
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 text-center font-bold flex items-center justify-center"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Create Donation
                </Link>
                <Link
                  to="/donations"
                  className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 text-center font-bold"
                >
                  Back to Donations
                </Link>
              </div>
            </div>

            {/* Storage Conditions */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-bold mb-4">Storage Conditions</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 font-medium">Temperature</span>
                  <span className="font-bold">{product.storage?.temperature || 4}°C</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 font-medium">Humidity</span>
                  <span className="font-bold">{product.storage?.humidity || 65}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 font-medium">Location</span>
                  <span className="font-bold">{product.storage?.location || "Main Storage"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // If this is an actual donation, show donation details
  const ngo = donation.ngoId

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link to="/donations" className="flex items-center text-green-600 hover:text-green-700 mb-4 font-bold">
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Donations
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Donation Details</h1>
            <p className="text-gray-600 font-medium">Donation ID: {donation._id}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-bold ${getStatusColor(donation.status)}`}>
            {donation.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Product & Donation Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Product Information */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Donated Product</h2>
            {product ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Product Name</p>
                  <p className="font-bold">{product.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Category</p>
                  <p className="font-bold capitalize">{product.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Batch</p>
                  <p className="font-bold">{product.batch}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Original Quantity</p>
                  <p className="font-bold">
                    {product.quantity} {product.unit}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Expiry Date</p>
                  <p className="font-bold text-red-600">{new Date(product.dates?.expiry).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Supplier</p>
                  <p className="font-bold">{product.supplier?.name || "Unknown"}</p>
                </div>
              </div>
            ) : (
              <p className="text-gray-600 font-medium">Product details not available.</p>
            )}
          </div>

          {/* Donation Specifics */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Donation Specifics</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600 font-medium">Donated Quantity</p>
                <p className="font-bold">{donation.quantity} units</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">Estimated Value</p>
                <p className="font-bold">
                  ${(donation.value || (product?.price?.current || 0) * donation.quantity).toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">Donation Date</p>
                <p className="font-bold">{new Date(donation.createdAt).toLocaleDateString()}</p>
              </div>
              {donation.pickupDate && (
                <div>
                  <p className="text-sm text-gray-600 font-medium">Scheduled Pickup</p>
                  <p className="font-bold flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(donation.pickupDate).toLocaleDateString()}
                  </p>
                </div>
              )}
              {donation.notes && (
                <div className="col-span-2 md:col-span-3">
                  <p className="text-sm text-gray-600 font-medium">Notes</p>
                  <p className="font-bold">{donation.notes}</p>
                </div>
              )}
            </div>
          </div>

          {/* Impact Metrics */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Impact Metrics</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 font-medium">Estimated Meals</p>
                <p className="font-bold flex items-center">
                  <Heart className="h-5 w-5 text-orange-500 mr-2" />
                  {donation.freshTrackData?.estimatedMeals || (donation.quantity * 2.5).toFixed(0)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-medium">CO2 Saved</p>
                <p className="font-bold flex items-center">
                  <DollarSign className="h-5 w-5 text-green-500 mr-2" />
                  {donation.freshTrackData?.environmentalImpact?.co2Saved ||
                    `${(donation.quantity * 2.1).toFixed(1)} kg`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - NGO Information */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold mb-4">Receiving NGO</h3>
            {ngo ? (
              <>
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-bold text-gray-900">{ngo.name}</h4>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1 font-medium">{ngo.rating?.average || "4.5"}</span>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span className="font-medium">{ngo.distance} away</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2" />
                    <span className="font-medium">{ngo.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    <span className="font-medium">Capacity: {ngo.capacity}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    <span className="font-medium">
                      Last pickup:{" "}
                      {ngo.lastDonationDate ? new Date(ngo.lastDonationDate).toLocaleDateString() : "Never"}
                    </span>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2 font-medium">Specialties:</p>
                  <div className="flex flex-wrap gap-1">
                    {(ngo.acceptedCategories || []).map((category, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full capitalize font-bold"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => window.open(`tel:${ngo.phone}`)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-bold flex items-center justify-center"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Contact NGO
                </button>
              </>
            ) : (
              <p className="text-gray-600 font-medium">NGO details not available.</p>
            )}
          </div>

          {/* Pickup Status */}
          {donation.status === "scheduled" && (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-bold mb-4">Pickup Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 font-medium">Status</span>
                  <span className="font-bold text-purple-600">Scheduled</span>
                </div>
                {donation.pickupDate && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 font-medium">Pickup Date</span>
                    <span className="font-bold">{new Date(donation.pickupDate).toLocaleDateString()}</span>
                  </div>
                )}
                <div className="pt-3 border-t">
                  <div className="flex items-center text-sm text-gray-600">
                    <Truck className="h-4 w-4 mr-2" />
                    <span className="font-medium">Awaiting pickup confirmation</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DonationDetail

