// "use client"
// import { useState, useEffect } from "react"
// import { Link } from "react-router-dom"
// import { Heart, Package, MapPin, Clock, Star, TrendingUp, Users, Gift, Calendar, Phone } from "lucide-react"
// import { donationsAPI } from "../utils/api"
// import { useAuth } from "../hooks/useAuth"

// const NGODashboard = () => {
//   const [donations, setDonations] = useState([])
//   const [availableProducts, setAvailableProducts] = useState([])
//   const [stats, setStats] = useState({})
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const { user } = useAuth()

//   useEffect(() => {
//     fetchNGOData()
//   }, [])

//   const fetchNGOData = async () => {
//     try {
//       setLoading(true)
//       const [donationsResponse, opportunitiesResponse] = await Promise.all([
//         donationsAPI.getAll({ limit: 10, ngoId: user?.id }),
//         donationsAPI.getOpportunities({ limit: 8 }),
//       ])

//       setDonations(donationsResponse.data.donations || [])
//       setAvailableProducts(opportunitiesResponse.data.opportunities || [])

//       // Calculate NGO-specific stats
//       const ngoStats = {
//         totalDonations: donationsResponse.data.donations?.length || 0,
//         totalValue: donationsResponse.data.donations?.reduce((sum, d) => sum + (d.value || 0), 0) || 0,
//         totalMeals:
//           donationsResponse.data.donations?.reduce((sum, d) => sum + (d.freshTrackData?.estimatedMeals || 0), 0) || 0,
//         pendingPickups:
//           donationsResponse.data.donations?.filter((d) => d.status === "confirmed" || d.status === "scheduled")
//             .length || 0,
//       }
//       setStats(ngoStats)
//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const requestDonation = async (productId) => {
//     try {
//       await donationsAPI.create({
//         productId,
//         ngoId: user?.id,
//         quantity: 10,
//         notes: "Requested via NGO dashboard",
//       })
//       alert("Donation request sent successfully!")
//       await fetchNGOData()
//     } catch (err) {
//       alert(`Failed to request donation: ${err.message}`)
//     }
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading NGO dashboard...</p>
//         </div>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
//           <p className="text-red-600 mb-4">{error}</p>
//           <button onClick={fetchNGOData} className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
//             Retry
//           </button>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* NGO Header */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             <div>
//               <div className="flex items-center space-x-3">
//                 <Heart className="h-8 w-8 text-green-600" />
//                 <div>
//                   <h1 className="text-3xl font-bold text-gray-900">NGO Dashboard</h1>
//                   <p className="text-gray-600 mt-1">
//                     Welcome, {user?.name || "NGO Representative"}! Manage your food donations.
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="flex space-x-3">
//               <Link
//                 to="/donations"
//                 className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
//               >
//                 <Heart className="h-4 w-4" />
//                 <span>My Donations</span>
//               </Link>
//               <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
//                 <Phone className="h-4 w-4" />
//                 <span>Contact Store</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* NGO Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Total Donations</p>
//                 <p className="text-3xl font-bold text-green-600">{stats.totalDonations}</p>
//                 <p className="text-sm text-green-600 flex items-center mt-1">
//                   <TrendingUp className="h-4 w-4 mr-1" />
//                   This Month
//                 </p>
//               </div>
//               <Heart className="h-12 w-12 text-green-600" />
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Total Value</p>
//                 <p className="text-3xl font-bold text-blue-600">${stats.totalValue?.toFixed(2) || "0.00"}</p>
//                 <p className="text-sm text-blue-600 flex items-center mt-1">
//                   <Gift className="h-4 w-4 mr-1" />
//                   Received
//                 </p>
//               </div>
//               <Gift className="h-12 w-12 text-blue-600" />
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Meals Provided</p>
//                 <p className="text-3xl font-bold text-purple-600">{stats.totalMeals}</p>
//                 <p className="text-sm text-purple-600 flex items-center mt-1">
//                   <Users className="h-4 w-4 mr-1" />
//                   Community Impact
//                 </p>
//               </div>
//               <Users className="h-12 w-12 text-purple-600" />
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Pending Pickups</p>
//                 <p className="text-3xl font-bold text-orange-600">{stats.pendingPickups}</p>
//                 <p className="text-sm text-orange-600 flex items-center mt-1">
//                   <Clock className="h-4 w-4 mr-1" />
//                   Scheduled
//                 </p>
//               </div>
//               <Calendar className="h-12 w-12 text-orange-600" />
//             </div>
//           </div>
//         </div>

//         {/* NGO Action Buttons */}
//         <div className="flex flex-wrap gap-4 mb-8">
//           <Link
//             to="/donations"
//             className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
//           >
//             <Heart className="h-5 w-5" />
//             <span>View My Donations</span>
//           </Link>

//           <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
//             <MapPin className="h-5 w-5" />
//             <span>Update Location</span>
//           </button>

//           <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2">
//             <Star className="h-5 w-5" />
//             <span>Rate Experience</span>
//           </button>
//         </div>

//         {/* NGO-specific sections */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//           {/* NGO Profile */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Organization Profile</h2>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <Heart className="h-5 w-5 text-green-600" />
//                   <span className="font-medium">Community Food Bank</span>
//                 </div>
//                 <span className="text-green-600 text-sm font-medium">Active</span>
//               </div>

//               <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <MapPin className="h-5 w-5 text-blue-600" />
//                   <span className="font-medium">2.3 km from store</span>
//                 </div>
//                 <span className="text-blue-600 text-sm font-medium">Nearby</span>
//               </div>

//               <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <Star className="h-5 w-5 text-purple-600" />
//                   <span className="font-medium">4.8 Rating</span>
//                 </div>
//                 <span className="text-purple-600 text-sm font-medium">Excellent</span>
//               </div>
//             </div>
//           </div>

//           {/* Recent Activity */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Donations This Week</span>
//                 <span className="font-bold text-green-600">12</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-green-500 h-2 rounded-full" style={{ width: "75%" }}></div>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Response Time</span>
//                 <span className="font-bold text-blue-600">2.5 hrs</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-blue-500 h-2 rounded-full" style={{ width: "85%" }}></div>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Community Impact</span>
//                 <span className="font-bold text-purple-600">High</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-purple-500 h-2 rounded-full" style={{ width: "90%" }}></div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Available Products for Donation */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
//           <div className="p-6 border-b border-gray-200">
//             <div className="flex items-center justify-between">
//               <h2 className="text-xl font-semibold text-gray-900">Available for Donation</h2>
//               <span className="text-sm text-gray-500">Updated in real-time</span>
//             </div>
//           </div>

//           {availableProducts.length > 0 ? (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
//               {availableProducts.map((product) => (
//                 <div
//                   key={product._id}
//                   className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
//                 >
//                   <div className="flex items-start justify-between mb-3">
//                     <div>
//                       <h3 className="font-semibold text-gray-900">{product.name}</h3>
//                       <p className="text-sm text-gray-600 capitalize">{product.category}</p>
//                     </div>
//                     <span
//                       className={`px-2 py-1 rounded-full text-xs font-medium ${
//                         product.donationInsights?.urgency === "high"
//                           ? "bg-red-100 text-red-800"
//                           : product.donationInsights?.urgency === "medium"
//                             ? "bg-yellow-100 text-yellow-800"
//                             : "bg-green-100 text-green-800"
//                       }`}
//                     >
//                       {product.donationInsights?.urgency || "low"} urgency
//                     </span>
//                   </div>

//                   <div className="space-y-2 text-sm text-gray-600 mb-4">
//                     <div className="flex justify-between">
//                       <span>Quantity:</span>
//                       <span className="font-medium">{product.quantity} units</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span>Expiry:</span>
//                       <span className="font-medium">{new Date(product.dates.expiry).toLocaleDateString()}</span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span>Est. Meals:</span>
//                       <span className="font-medium">{product.donationInsights?.estimatedMeals || 0}</span>
//                     </div>
//                   </div>

//                   <button
//                     onClick={() => requestDonation(product._id)}
//                     className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 text-sm font-medium"
//                   >
//                     Request Donation
//                   </button>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="p-12 text-center">
//               <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//               <h3 className="text-lg font-medium text-gray-900 mb-2">No products available</h3>
//               <p className="text-gray-600">Check back later for new donation opportunities.</p>
//             </div>
//           )}
//         </div>

//         {/* Recent Donations */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//           <div className="p-6 border-b border-gray-200">
//             <h2 className="text-xl font-semibold text-gray-900">My Recent Donations</h2>
//           </div>

//           {donations.length > 0 ? (
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Product
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Quantity
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Status
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Est. Meals
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Date
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {donations.map((donation) => (
//                     <tr key={donation._id} className="hover:bg-gray-50">
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="text-sm font-medium text-gray-900">{donation.productId?.name || "Product"}</div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{donation.quantity} units</td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span
//                           className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                             donation.status === "delivered"
//                               ? "bg-green-100 text-green-800"
//                               : donation.status === "collected"
//                                 ? "bg-blue-100 text-blue-800"
//                                 : donation.status === "confirmed"
//                                   ? "bg-yellow-100 text-yellow-800"
//                                   : "bg-gray-100 text-gray-800"
//                           }`}
//                         >
//                           {donation.status}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                         {donation.freshTrackData?.estimatedMeals || 0}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                         {new Date(donation.createdAt).toLocaleDateString()}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           ) : (
//             <div className="p-12 text-center">
//               <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//               <h3 className="text-lg font-medium text-gray-900 mb-2">No donations yet</h3>
//               <p className="text-gray-600">Start by requesting donations from available products above.</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default NGODashboard


"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Heart, Package, Users, TrendingUp, Award, Calendar, MapPin } from "lucide-react"
import { useAuth } from "../hooks/useAuth"

const NGODashboard = () => {
  const [donations, setDonations] = useState([])
  const [userStats, setUserStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const { user } = useAuth()

  useEffect(() => {
    fetchDashboardData()
    fetchUserStats()
    // Set up real-time updates
    const interval = setInterval(() => {
      fetchDashboardData()
      fetchUserStats()
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token")

      const response = await fetch("http://localhost:5003/api/donations?limit=10", {
        headers: { Authorization: `Bearer ${token}` },
      })

      const data = await response.json()
      setDonations(data.data?.donations || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchUserStats = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://localhost:5003/api/gamification/stats", {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      setUserStats(data.data?.stats)
    } catch (err) {
      console.error("Failed to fetch user stats:", err)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading NGO dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* NGO Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3">
                <Heart className="h-8 w-8 text-purple-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">NGO Dashboard</h1>
                  <p className="text-gray-600 mt-1">
                    Welcome back, {user.name || "NGO Representative"}! Manage your donations and impact.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              <Link
                to="/donations"
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
              >
                <Heart className="h-4 w-4" />
                <span>My Donations</span>
              </Link>
              <Link
                to="/gamification"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <Award className="h-4 w-4" />
                <span>Community</span>
              </Link>
            </div>
          </div>
        </div>

        {/* NGO Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">My Donations</p>
                <p className="text-3xl font-bold text-green-600">{userStats?.totalDonations || 0}</p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  This Month
                </p>
              </div>
              <Heart className="h-12 w-12 text-green-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-3xl font-bold text-blue-600">$1,247</p>
                <p className="text-sm text-blue-600 flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Received
                </p>
              </div>
              <Package className="h-12 w-12 text-blue-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Meals Provided</p>
                <p className="text-3xl font-bold text-purple-600">{Math.floor((userStats?.wasteReduced || 0) * 2.5)}</p>
                <p className="text-sm text-purple-600 flex items-center mt-1">
                  <Users className="h-4 w-4 mr-1" />
                  Community Impact
                </p>
              </div>
              <Users className="h-12 w-12 text-purple-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Pickups</p>
                <p className="text-3xl font-bold text-orange-600">3</p>
                <p className="text-sm text-orange-600 flex items-center mt-1">
                  <Calendar className="h-4 w-4 mr-1" />
                  Scheduled
                </p>
              </div>
              <Calendar className="h-12 w-12 text-orange-600" />
            </div>
          </div>
        </div>

        {/* NGO Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Heart className="h-5 w-5 mr-2" />
              Organization Profile
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Heart className="h-5 w-5 text-green-600" />
                  <span className="font-medium">Community Food Bank</span>
                </div>
                <span className="text-green-600 text-sm font-medium">Active</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <span className="font-medium">Downtown Location</span>
                </div>
                <span className="text-blue-600 text-sm font-medium">2.5 km away</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-purple-600" />
                  <span className="font-medium">Capacity: 500 units/week</span>
                </div>
                <span className="text-purple-600 text-sm font-medium">Available</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              Recent Activity
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Donations This Week</span>
                <span className="font-bold text-green-600">12</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "75%" }}></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Community Rating</span>
                <span className="font-bold text-blue-600">4.8/5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "96%" }}></div>
              </div>
              {userStats && (
                <div className="bg-purple-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-purple-900">Environmental Impact</p>
                  <p className="text-lg font-bold text-purple-600">{userStats.co2Saved || 0} kg CO2 saved</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Donations */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Donations</h2>
            <Link
              to="/donations"
              className="text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-1"
            >
              <span>View All</span>
              <TrendingUp className="h-4 w-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pickup Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Impact
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {donations.slice(0, 5).map((donation) => (
                  <tr key={donation._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{donation.productName || "Product"}</div>
                        <div className="text-sm text-gray-500">{donation.category || "Category"}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{donation.quantity} units</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(donation.pickup_date || donation.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {donation.status || "Completed"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {Math.floor((donation.quantity || 0) * 2.5)} meals
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NGODashboard
