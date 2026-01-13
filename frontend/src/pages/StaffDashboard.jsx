// "use client"
// import { useState, useEffect } from "react"
// import { Link } from "react-router-dom"
// import { Package, AlertTriangle, Heart, BarChart3, Eye, Award, CheckCircle } from "lucide-react"
// import { productsAPI, analyticsAPI, mlAPI } from "../utils/api.js"
// import { useAuth } from "../hooks/useAuth"

// const StaffDashboard = () => {
//   const [dashboardData, setDashboardData] = useState(null)
//   const [products, setProducts] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const [predicting, setPredicting] = useState(false)
//   const { user } = useAuth()

//   useEffect(() => {
//     fetchDashboardData()
//   }, [])

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true)
//       const [analyticsResponse, productsResponse] = await Promise.all([
//         analyticsAPI.getDashboard({ period: "30" }),
//         productsAPI.getAll({ limit: 8, sortBy: "predictions.spoilageRisk", sortOrder: "desc" }),
//       ])

//       setDashboardData(analyticsResponse.data)
//       setProducts(productsResponse.data.products)
//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const runPrediction = async (productId) => {
//     try {
//       setPredicting(true)
//       await mlAPI.predict(productId)
//       await fetchDashboardData()
//     } catch (err) {
//       console.error("Prediction error:", err)
//     } finally {
//       setPredicting(false)
//     }
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading staff dashboard...</p>
//         </div>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
//           <p className="text-red-600 mb-4">{error}</p>
//           <button
//             onClick={fetchDashboardData}
//             className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
//           >
//             Retry
//           </button>
//         </div>
//       </div>
//     )
//   }

//   const stats = dashboardData?.overview || {}

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Staff Header */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             <div>
//               <div className="flex items-center space-x-3">
//                 <Package className="h-8 w-8 text-blue-600" />
//                 <div>
//                   <h1 className="text-3xl font-bold text-gray-900">Staff Dashboard</h1>
//                   <p className="text-gray-600 mt-1">
//                     Welcome back, {user?.name || "Staff Member"}! Monitor and update inventory.
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="flex space-x-3">
//               <Link
//                 to="/products"
//                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
//               >
//                 <Eye className="h-4 w-4" />
//                 <span>View Products</span>
//               </Link>
//               <Link
//                 to="/gamification"
//                 className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
//               >
//                 <Award className="h-4 w-4" />
//                 <span>My Progress</span>
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Staff Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Products to Monitor</p>
//                 <p className="text-3xl font-bold text-blue-600">{stats.totalProducts || 0}</p>
//                 <p className="text-sm text-blue-600 flex items-center mt-1">
//                   <Eye className="h-4 w-4 mr-1" />
//                   View Access
//                 </p>
//               </div>
//               <Package className="h-12 w-12 text-blue-600" />
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Items Need Attention</p>
//                 <p className="text-3xl font-bold text-orange-600">{stats.criticalCount || 0}</p>
//                 <p className="text-sm text-orange-600 flex items-center mt-1">
//                   <AlertTriangle className="h-4 w-4 mr-1" />
//                   Monitor Closely
//                 </p>
//               </div>
//               <AlertTriangle className="h-12 w-12 text-orange-600" />
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">My Points</p>
//                 <p className="text-3xl font-bold text-purple-600">2,450</p>
//                 <p className="text-sm text-purple-600 flex items-center mt-1">
//                   <Award className="h-4 w-4 mr-1" />
//                   Level 7
//                 </p>
//               </div>
//               <Award className="h-12 w-12 text-purple-600" />
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Tasks Completed</p>
//                 <p className="text-3xl font-bold text-green-600">156</p>
//                 <p className="text-sm text-green-600 flex items-center mt-1">
//                   <CheckCircle className="h-4 w-4 mr-1" />
//                   This Month
//                 </p>
//               </div>
//               <CheckCircle className="h-12 w-12 text-green-600" />
//             </div>
//           </div>
//         </div>

//         {/* Staff Action Buttons */}
//         <div className="flex flex-wrap gap-4 mb-8">
//           <Link
//             to="/products"
//             className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
//           >
//             <Package className="h-5 w-5" />
//             <span>Monitor Products</span>
//           </Link>

//           <Link
//             to="/donations"
//             className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
//           >
//             <Heart className="h-5 w-5" />
//             <span>Create Donations</span>
//           </Link>

//           <Link
//             to="/analytics"
//             className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
//           >
//             <BarChart3 className="h-5 w-5" />
//             <span>View Analytics</span>
//           </Link>

//           <Link
//             to="/alerts"
//             className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-2"
//           >
//             <AlertTriangle className="h-5 w-5" />
//             <span>My Alerts</span>
//           </Link>
//         </div>

//         {/* Staff-specific sections */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//           {/* My Tasks */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">My Daily Tasks</h2>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
//                   <span className="font-medium">Monitor High-Risk Products</span>
//                 </div>
//                 <span className="text-blue-600 text-sm font-medium">3 items</span>
//               </div>

//               <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//                   <span className="font-medium">Update Product Status</span>
//                 </div>
//                 <span className="text-green-600 text-sm font-medium">5 pending</span>
//               </div>

//               <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
//                   <span className="font-medium">Run ML Predictions</span>
//                 </div>
//                 <span className="text-purple-600 text-sm font-medium">Available</span>
//               </div>
//             </div>
//           </div>

//           {/* My Performance */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">My Performance</h2>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Tasks Completed</span>
//                 <span className="font-bold text-green-600">95%</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-green-500 h-2 rounded-full" style={{ width: "95%" }}></div>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Accuracy Rate</span>
//                 <span className="font-bold text-blue-600">88%</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-blue-500 h-2 rounded-full" style={{ width: "88%" }}></div>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Response Time</span>
//                 <span className="font-bold text-purple-600">Fast</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-purple-500 h-2 rounded-full" style={{ width: "82%" }}></div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Products to Monitor */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//           <div className="p-6 border-b border-gray-200">
//             <div className="flex items-center justify-between">
//               <h2 className="text-xl font-semibold text-gray-900">Products Requiring Attention</h2>
//               <Link to="/products" className="text-blue-600 hover:text-blue-700 font-medium">
//                 View All Products
//               </Link>
//             </div>
//           </div>

//           {products.length > 0 ? (
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Product
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Status
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Risk Level
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Expiry
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Staff Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {products.map((product) => (
//                     <tr key={product._id} className="hover:bg-gray-50">
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div>
//                           <div className="text-sm font-medium text-gray-900">{product.name}</div>
//                           <div className="text-sm text-gray-500">Qty: {product.quantity}</div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span
//                           className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
//                             product.status === "critical"
//                               ? "bg-red-100 text-red-800"
//                               : product.status === "warning"
//                                 ? "bg-yellow-100 text-yellow-800"
//                                 : "bg-green-100 text-green-800"
//                           }`}
//                         >
//                           {product.status}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div className="flex items-center">
//                           <span className="text-sm text-gray-900">{product.predictions?.spoilageRisk || 0}%</span>
//                           <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
//                             <div
//                               className={`h-2 rounded-full ${
//                                 (product.predictions?.spoilageRisk || 0) > 70
//                                   ? "bg-red-500"
//                                   : (product.predictions?.spoilageRisk || 0) > 40
//                                     ? "bg-yellow-500"
//                                     : "bg-green-500"
//                               }`}
//                               style={{ width: `${product.predictions?.spoilageRisk || 0}%` }}
//                             ></div>
//                           </div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                         {new Date(product.dates.expiry).toLocaleDateString()}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
//                         <Link to={`/product/${product._id}`} className="text-blue-600 hover:text-blue-900">
//                           View
//                         </Link>
//                         <button
//                           onClick={() => runPrediction(product._id)}
//                           disabled={predicting}
//                           className="text-purple-600 hover:text-purple-900 disabled:opacity-50"
//                         >
//                           {predicting ? "Predicting..." : "Predict"}
//                         </button>
//                         {product.predictions?.spoilageRisk > 50 && (
//                           <button className="text-green-600 hover:text-green-900">Donate</button>
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           ) : (
//             <div className="p-12 text-center">
//               <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//               <h3 className="text-lg font-medium text-gray-900 mb-2">All products are in good condition</h3>
//               <p className="text-gray-600">Keep up the great work monitoring the inventory!</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default StaffDashboard


"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Package, AlertTriangle, Award, Eye, TrendingUp, CheckCircle } from "lucide-react"
import { useAuth } from "../hooks/useAuth"

const StaffDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [products, setProducts] = useState([])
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

      const [analyticsResponse, productsResponse] = await Promise.all([
        fetch("http://localhost:5003/api/analytics/dashboard?period=30", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("http://localhost:5003/api/products?limit=10&sortBy=createdAt&sortOrder=desc", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ])

      const analyticsData = await analyticsResponse.json()
      const productsData = await productsResponse.json()
      console.log(productsData)
      setDashboardData(analyticsData.data)
      setProducts(productsData.data?.products || [])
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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading staff dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  const stats = dashboardData?.overview || {}

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Staff Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3">
                <Package className="h-8 w-8 text-blue-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Staff Dashboard</h1>
                  <p className="text-gray-600 mt-1">
                    Welcome back, {user?.name || "Staff Member"}! Monitor and manage products.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              <Link
                to="/products"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Eye className="h-4 w-4" />
                <span>View Products</span>
              </Link>
              <Link
                to="/gamification"
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
              >
                <Award className="h-4 w-4" />
                <span>My Progress</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Staff Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Products to Monitor</p>
                <p className="text-3xl font-bold text-blue-600">{stats.totalProducts || 0}</p>
                <p className="text-sm text-blue-600 flex items-center mt-1">
                  <Eye className="h-4 w-4 mr-1" />
                  View Access
                </p>
              </div>
              <Package className="h-12 w-12 text-blue-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Items Need Attention</p>
                <p className="text-3xl font-bold text-red-600">{stats.criticalCount || 0}</p>
                <p className="text-sm text-red-600 flex items-center mt-1">
                  <AlertTriangle className="h-4 w-4 mr-1" />
                  Monitor Closely
                </p>
              </div>
              <AlertTriangle className="h-12 w-12 text-red-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">My Points</p>
                <p className="text-3xl font-bold text-purple-600">{userStats?.points || 0}</p>
                <p className="text-sm text-purple-600 flex items-center mt-1">
                  <Award className="h-4 w-4 mr-1" />
                  Level {userStats?.level || 1}
                </p>
              </div>
              <Award className="h-12 w-12 text-purple-600" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tasks Completed</p>
                <p className="text-3xl font-bold text-green-600">{userStats?.totalDonations || 0}</p>
                <p className="text-sm text-green-600 flex items-center mt-1">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  This Month
                </p>
              </div>
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>
        </div>

        {/* Staff Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              My Daily Tasks
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-medium">Monitor High-Risk Products</span>
                </div>
                <span className="text-blue-600 text-sm font-medium">{stats.criticalCount || 0} items</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium">Update Product Status</span>
                </div>
                <span className="text-green-600 text-sm font-medium">5 pending</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="font-medium">Complete Donations</span>
                </div>
                <span className="text-purple-600 text-sm font-medium">2 ready</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="h-5 w-5 mr-2" />
              My Performance
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Tasks Completed</span>
                <span className="font-bold text-green-600">95%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "95%" }}></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Quality Score</span>
                <span className="font-bold text-blue-600">4.8/5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "96%" }}></div>
              </div>
              {userStats && (
                <div className="bg-purple-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-purple-900">Current Streak</p>
                  <p className="text-lg font-bold text-purple-600">{userStats.streak || 0} days</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Products to Monitor */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Products to Monitor</h2>
            <Link to="/products" className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1">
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
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Expiry
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products.slice(0, 5).map((product) => {
                  const daysLeft = Math.ceil((new Date(product.dates.expiry) - new Date()) / (1000 * 60 * 60 * 24))
                  const isExpiringSoon = daysLeft <= 3
                  const isExpired = daysLeft < 0

                  return (
                    <tr key={product._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{product.name}</div>
                          <div className="text-sm text-gray-500">{product.batch}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {product.quantity} {product.unit}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(product.dates.expiry).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            isExpired
                              ? "bg-red-100 text-red-800"
                              : isExpiringSoon
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                          }`}
                        >
                          {isExpired ? "Expired" : isExpiringSoon ? "Expiring Soon" : "Fresh"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Link to={`/product/${product._id}`} className="text-blue-600 hover:text-blue-900">
                          Monitor
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StaffDashboard
