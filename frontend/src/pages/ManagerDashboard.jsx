// "use client"
// import { useState, useEffect } from "react"
// import { Link } from "react-router-dom"
// import {
//   Package,
//   AlertTriangle,
//   Heart,
//   DollarSign,
//   BarChart3,
//   Zap,
//   Plus,
//   TrendingUp,
//   Shield,
//   Award,
// } from "lucide-react"
// import { productsAPI, analyticsAPI, mlAPI, donationsAPI } from "../utils/api"
// import { useAuth } from "../hooks/useAuth"

// const ManagerDashboard = () => {
//   const [dashboardData, setDashboardData] = useState(null)
//   const [products, setProducts] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const [mlLoading, setMlLoading] = useState(false)
//   const [addingProduct, setAddingProduct] = useState(false)
//   const { user } = useAuth()

//   useEffect(() => {
//     fetchDashboardData()
//   }, [])

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true)
//       const [analyticsResponse, productsResponse, donationsResponse] = await Promise.all([
//         analyticsAPI.getDashboard({ period: "30" }),
//         productsAPI.getAll({ limit: 10, sortBy: "createdAt", sortOrder: "desc" }),
//         donationsAPI.getAll({ limit: 5 }),
//       ])

//       setDashboardData(analyticsResponse.data)
//       setProducts(productsResponse.data.products)
//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const runMLPredictions = async () => {
//     try {
//       setMlLoading(true)
//       await mlAPI.batchPredict({ limit: 50 })
//       await fetchDashboardData()
//     } catch (err) {
//       console.error("ML prediction error:", err)
//     } finally {
//       setMlLoading(false)
//     }
//   }

//   const addSampleProduct = async () => {
//     try {
//       setAddingProduct(true)
//       const categories = ["Dairy", "Bakery", "Produce", "Meat", "Frozen"]
//       const randomCategory = categories[Math.floor(Math.random() * categories.length)]

//       const sampleProduct = {
//         name: `${randomCategory} Product ${Date.now()}`,
//         category: randomCategory.toLowerCase(),
//         batch: `${randomCategory.substring(0, 3).toUpperCase()}-${Date.now()}`,
//         quantity: Math.floor(Math.random() * 50) + 10,
//         unit: "pieces",
//         price: {
//           original: Math.floor(Math.random() * 10) + 2.99,
//           current: Math.floor(Math.random() * 10) + 2.99,
//         },
//         dates: {
//           manufactured: new Date(Date.now() - Math.floor(Math.random() * 5) * 24 * 60 * 60 * 1000).toISOString(),
//           expiry: new Date(Date.now() + Math.floor(Math.random() * 14 + 1) * 24 * 60 * 60 * 1000).toISOString(),
//           received: new Date().toISOString(),
//         },
//         storage: {
//           temperature: randomCategory === "Frozen" ? -18 : randomCategory === "Dairy" ? 4 : 20,
//           humidity: Math.floor(Math.random() * 20) + 60,
//           location: `${randomCategory} Section A`,
//         },
//         supplier: {
//           name: `${randomCategory} Suppliers Co.`,
//           contact: `+1-555-${Math.floor(Math.random() * 9000) + 1000}`,
//         },
//       }

//       await productsAPI.create(sampleProduct)
//       await fetchDashboardData()
//       alert(`✅ Sample product "${sampleProduct.name}" added successfully!`)
//     } catch (err) {
//       alert(`❌ Failed to add sample product: ${err.message}`)
//     } finally {
//       setAddingProduct(false)
//     }
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading manager dashboard...</p>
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
//             className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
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
//         {/* Manager Header */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             <div>
//               <div className="flex items-center space-x-3">
//                 <Shield className="h-8 w-8 text-green-600" />
//                 <div>
//                   <h1 className="text-3xl font-bold text-gray-900">Manager Dashboard</h1>
//                   <p className="text-gray-600 mt-1">
//                     Welcome back, {user?.name || "Manager"}! Full system access enabled.
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="flex space-x-3">
//               <Link
//                 to="/products"
//                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
//               >
//                 <Package className="h-4 w-4" />
//                 <span>Manage Products</span>
//               </Link>
//               <button
//                 onClick={addSampleProduct}
//                 disabled={addingProduct}
//                 className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
//               >
//                 <Plus className="h-4 w-4" />
//                 <span>{addingProduct ? "Adding..." : "Add Product"}</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Manager Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Total Products</p>
//                 <p className="text-3xl font-bold text-gray-900">{stats.totalProducts || 0}</p>
//                 <p className="text-sm text-green-600 flex items-center mt-1">
//                   <TrendingUp className="h-4 w-4 mr-1" />
//                   Full Control
//                 </p>
//               </div>
//               <Package className="h-12 w-12 text-blue-600" />
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Critical Items</p>
//                 <p className="text-3xl font-bold text-red-600">{stats.criticalCount || 0}</p>
//                 <p className="text-sm text-red-600 flex items-center mt-1">
//                   <AlertTriangle className="h-4 w-4 mr-1" />
//                   Requires Action
//                 </p>
//               </div>
//               <AlertTriangle className="h-12 w-12 text-red-600" />
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Total Value</p>
//                 <p className="text-3xl font-bold text-green-600">${(stats.totalValue || 0).toLocaleString()}</p>
//                 <p className="text-sm text-green-600 flex items-center mt-1">
//                   <TrendingUp className="h-4 w-4 mr-1" />
//                   Inventory Worth
//                 </p>
//               </div>
//               <DollarSign className="h-12 w-12 text-green-600" />
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Active Alerts</p>
//                 <p className="text-3xl font-bold text-orange-600">{stats.activeAlerts || 0}</p>
//                 <p className="text-sm text-orange-600 flex items-center mt-1">
//                   <BarChart3 className="h-4 w-4 mr-1" />
//                   System Alerts
//                 </p>
//               </div>
//               <BarChart3 className="h-12 w-12 text-orange-600" />
//             </div>
//           </div>
//         </div>

//         {/* Manager Action Buttons */}
//         <div className="flex flex-wrap gap-4 mb-8">
//           <button
//             onClick={runMLPredictions}
//             disabled={mlLoading}
//             className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
//           >
//             <Zap className="h-5 w-5" />
//             <span>{mlLoading ? "Running Predictions..." : "Run ML Predictions"}</span>
//           </button>

//           <Link
//             to="/analytics"
//             className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
//           >
//             <BarChart3 className="h-5 w-5" />
//             <span>Advanced Analytics</span>
//           </Link>

//           <Link
//             to="/donations"
//             className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
//           >
//             <Heart className="h-5 w-5" />
//             <span>Donation Management</span>
//           </Link>

//           <Link
//             to="/alerts"
//             className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
//           >
//             <AlertTriangle className="h-5 w-5" />
//             <span>System Alerts ({stats.activeAlerts || 0})</span>
//           </Link>

//           <Link
//             to="/gamification"
//             className="bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700 transition-colors flex items-center space-x-2"
//           >
//             <Award className="h-5 w-5" />
//             <span>Team Gamification</span>
//           </Link>
//         </div>

//         {/* Manager-specific sections */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//           {/* System Overview */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">System Overview</h2>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//                   <span className="font-medium">FreshTrack ML System</span>
//                 </div>
//                 <span className="text-green-600 text-sm font-medium">Active</span>
//               </div>

//               <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
//                   <span className="font-medium">Donation Network</span>
//                 </div>
//                 <span className="text-blue-600 text-sm font-medium">5 NGOs Connected</span>
//               </div>

//               <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
//                   <span className="font-medium">Gamification System</span>
//                 </div>
//                 <span className="text-purple-600 text-sm font-medium">Engaged</span>
//               </div>
//             </div>
//           </div>

//           {/* Team Performance */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4">Team Performance</h2>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Waste Reduction</span>
//                 <span className="font-bold text-green-600">85%</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }}></div>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Donation Success</span>
//                 <span className="font-bold text-blue-600">92%</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-blue-500 h-2 rounded-full" style={{ width: "92%" }}></div>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Team Engagement</span>
//                 <span className="font-bold text-purple-600">78%</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-purple-500 h-2 rounded-full" style={{ width: "78%" }}></div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Recent Products Table */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200">
//           <div className="p-6 border-b border-gray-200">
//             <div className="flex items-center justify-between">
//               <h2 className="text-xl font-semibold text-gray-900">Recent Products (Manager View)</h2>
//               <Link to="/products" className="text-green-600 hover:text-green-700 font-medium">
//                 Manage All Products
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
//                       Category
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Status
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Risk
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Value
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                       Manager Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {products.map((product) => (
//                     <tr key={product._id} className="hover:bg-gray-50">
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div>
//                           <div className="text-sm font-medium text-gray-900">{product.name}</div>
//                           <div className="text-sm text-gray-500">Batch: {product.batch}</div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
//                           {product.category}
//                         </span>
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
//                         ${(product.price?.current * product.quantity).toFixed(2)}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
//                         <Link to={`/product/${product._id}`} className="text-blue-600 hover:text-blue-900">
//                           Manage
//                         </Link>
//                         <button className="text-green-600 hover:text-green-900">Donate</button>
//                         <button className="text-orange-600 hover:text-orange-900">Discount</button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           ) : (
//             <div className="p-12 text-center">
//               <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//               <h3 className="text-lg font-medium text-gray-900 mb-2">No products yet</h3>
//               <p className="text-gray-600 mb-4">Start by adding products to your inventory.</p>
//               <button
//                 onClick={addSampleProduct}
//                 disabled={addingProduct}
//                 className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
//               >
//                 {addingProduct ? "Adding..." : "Add Sample Product"}
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ManagerDashboard

// "use client"

// import { useState, useEffect } from "react"
// import { Link } from "react-router-dom"
// import { Package, AlertTriangle, DollarSign, BarChart3, Zap, Plus, TrendingUp, Shield, Award } from "lucide-react"
// import { useAuth } from "../hooks/useAuth"

// const ManagerDashboard = () => {
//   const [dashboardData, setDashboardData] = useState(null)
//   const [products, setProducts] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const [mlLoading, setMlLoading] = useState(false)
//   const [addingProduct, setAddingProduct] = useState(false)
//   const { user } = useAuth()

//   useEffect(() => {
//     fetchDashboardData()
//     // Set up real-time updates
//     const interval = setInterval(fetchDashboardData, 60000)
//     return () => clearInterval(interval)
//   }, [])

//   const fetchDashboardData = async () => {
//     try {
//       setLoading(true)
//       const token = localStorage.getItem("token")

//       const [analyticsResponse, productsResponse, donationsResponse] = await Promise.all([
//         fetch("http://localhost:5003/api/analytics/dashboard?period=30", {
//           headers: { Authorization: `Bearer ${token}` },
//         }),
//         fetch("http://localhost:5003/api/products?limit=10&sortBy=createdAt&sortOrder=desc", {
//           headers: { Authorization: `Bearer ${token}` },
//         }),
//         fetch("http://localhost:5003/api/donations?limit=5", {
//           headers: { Authorization: `Bearer ${token}` },
//         }),
//       ])

//       const analyticsData = await analyticsResponse.json()
//       const productsData = await productsResponse.json()
//       const donationsData = await donationsResponse.json()

//       setDashboardData(analyticsData.data)
//       setProducts(productsData.data?.products || [])
//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const runMLPredictions = async () => {
//     try {
//       setMlLoading(true)
//       const token = localStorage.getItem("token")

//       const response = await fetch("http://localhost:5003/api/ml/batch-predict", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ limit: 50 }),
//       })

//       const result = await response.json()
//       if (result.success) {
//         alert(
//           `✅ ML predictions completed! Processed ${result.data.summary.processed} products, created ${result.data.summary.alertsCreated} alerts`,
//         )
//         await fetchDashboardData()
//       } else {
//         alert(`❌ ML prediction failed: ${result.message}`)
//       }
//     } catch (err) {
//       console.error("ML prediction error:", err)
//       alert(`❌ ML prediction failed: ${err.message}`)
//     } finally {
//       setMlLoading(false)
//     }
//   }

//   const addSampleProduct = async () => {
//     try {
//       setAddingProduct(true)
//       const token = localStorage.getItem("token")

//       const categories = ["Dairy", "Bakery", "Produce", "Meat", "Frozen"]
//       const randomCategory = categories[Math.floor(Math.random() * categories.length)]

//       const sampleProduct = {
//         name: `${randomCategory} Product ${Date.now()}`,
//         category: randomCategory.toLowerCase(),
//         batch: `${randomCategory.substring(0, 3).toUpperCase()}-${Date.now()}`,
//         quantity: Math.floor(Math.random() * 50) + 10,
//         unit: "pieces",
//         price: {
//           original: Math.floor(Math.random() * 10) + 2.99,
//           current: Math.floor(Math.random() * 10) + 2.99,
//         },
//         dates: {
//           manufactured: new Date(Date.now() - Math.floor(Math.random() * 5) * 24 * 60 * 60 * 1000).toISOString(),
//           expiry: new Date(Date.now() + Math.floor(Math.random() * 14 + 1) * 24 * 60 * 60 * 1000).toISOString(),
//           received: new Date().toISOString(),
//         },
//         storage: {
//           temperature: randomCategory === "Frozen" ? -18 : randomCategory === "Dairy" ? 4 : 20,
//           humidity: Math.floor(Math.random() * 20) + 60,
//           location: `${randomCategory} Section A`,
//         },
//         supplier: {
//           name: `${randomCategory} Suppliers Co.`,
//           contact: `+1-555-${Math.floor(Math.random() * 9000) + 1000}`,
//         },
//       }

//       const response = await fetch("http://localhost:5003/api/products", {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(sampleProduct),
//       })

//       const result = await response.json()
//       if (result.success) {
//         alert(`✅ Sample product "${sampleProduct.name}" added successfully!`)
//         await fetchDashboardData()
//       } else {
//         alert(`❌ Failed to add sample product: ${result.message}`)
//       }
//     } catch (err) {
//       alert(`❌ Failed to add sample product: ${err.message}`)
//     } finally {
//       setAddingProduct(false)
//     }
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading manager dashboard...</p>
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
//             className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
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
//         {/* Manager Header */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             <div>
//               <div className="flex items-center space-x-3">
//                 <Shield className="h-8 w-8 text-green-600" />
//                 <div>
//                   <h1 className="text-3xl font-bold text-gray-900">Manager Dashboard</h1>
//                   <p className="text-gray-600 mt-1">
//                     Welcome back, {user?.name || "Manager"}! Full system access enabled.
//                   </p>
//                 </div>
//               </div>
//             </div>
//             <div className="flex space-x-3">
//               <Link
//                 to="/products"
//                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
//               >
//                 <Package className="h-4 w-4" />
//                 <span>Manage Products</span>
//               </Link>
//               <button
//                 onClick={addSampleProduct}
//                 disabled={addingProduct}
//                 className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 disabled:opacity-50"
//               >
//                 <Plus className="h-4 w-4" />
//                 <span>{addingProduct ? "Adding..." : "Add Product"}</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Manager Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Total Products</p>
//                 <p className="text-3xl font-bold text-gray-900">{stats.totalProducts || 0}</p>
//                 <p className="text-sm text-green-600 flex items-center mt-1">
//                   <TrendingUp className="h-4 w-4 mr-1" />
//                   Full Control
//                 </p>
//               </div>
//               <Package className="h-12 w-12 text-blue-600" />
//             </div>
//           </div>
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Critical Items</p>
//                 <p className="text-3xl font-bold text-red-600">{stats.criticalCount || 0}</p>
//                 <p className="text-sm text-red-600 flex items-center mt-1">
//                   <AlertTriangle className="h-4 w-4 mr-1" />
//                   Requires Action
//                 </p>
//               </div>
//               <AlertTriangle className="h-12 w-12 text-red-600" />
//             </div>
//           </div>
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Total Value</p>
//                 <p className="text-3xl font-bold text-green-600">${(stats.totalValue || 0).toLocaleString()}</p>
//                 <p className="text-sm text-green-600 flex items-center mt-1">
//                   <TrendingUp className="h-4 w-4 mr-1" />
//                   Inventory Worth
//                 </p>
//               </div>
//               <DollarSign className="h-12 w-12 text-green-600" />
//             </div>
//           </div>
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Active Alerts</p>
//                 <p className="text-3xl font-bold text-orange-600">{stats.activeAlerts || 0}</p>
//                 <p className="text-sm text-orange-600 flex items-center mt-1">
//                   <AlertTriangle className="h-4 w-4 mr-1" />
//                   System Alerts
//                 </p>
//               </div>
//               <AlertTriangle className="h-12 w-12 text-orange-600" />
//             </div>
//           </div>
//         </div>

//         {/* Manager Actions */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
//               <Zap className="h-5 w-5 mr-2" />
//               AI & ML Operations
//             </h2>
//             <div className="space-y-4">
//               <button
//                 onClick={runMLPredictions}
//                 disabled={mlLoading}
//                 className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
//               >
//                 {mlLoading ? (
//                   <>
//                     <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
//                     <span>Running ML Predictions...</span>
//                   </>
//                 ) : (
//                   <>
//                     <Zap className="h-4 w-4" />
//                     <span>Run ML Predictions</span>
//                   </>
//                 )}
//               </button>
//               <p className="text-sm text-gray-600">
//                 Analyze all products using FreshTrack AI to predict spoilage risk and generate alerts.
//               </p>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
//               <BarChart3 className="h-5 w-5 mr-2" />
//               System Overview
//             </h2>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//                   <span className="font-medium">FreshTrack ML System</span>
//                 </div>
//                 <span className="text-green-600 text-sm font-medium">Active</span>
//               </div>
//               <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
//                   <span className="font-medium">Excel Data Integration</span>
//                 </div>
//                 <span className="text-blue-600 text-sm font-medium">Live</span>
//               </div>
//               <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
//                 <div className="flex items-center space-x-3">
//                   <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
//                   <span className="font-medium">Gamification System</span>
//                 </div>
//                 <span className="text-purple-600 text-sm font-medium">Engaged</span>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
//               <Award className="h-5 w-5 mr-2" />
//               Team Performance
//             </h2>
//             <div className="space-y-4">
//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Waste Reduction</span>
//                 <span className="font-bold text-green-600">85%</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }}></div>
//               </div>
//               <div className="flex items-center justify-between">
//                 <span className="text-gray-600">Donation Success</span>
//                 <span className="font-bold text-blue-600">92%</span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div className="bg-blue-500 h-2 rounded-full" style={{ width: "92%" }}></div>
//               </div>
//               <Link
//                 to="/gamification"
//                 className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
//               >
//                 <Award className="h-4 w-4" />
//                 <span>View Champions</span>
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Recent Products */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-xl font-semibold text-gray-900">Recent Products</h2>
//             <Link
//               to="/products"
//               className="text-green-600 hover:text-green-700 font-medium flex items-center space-x-1"
//             >
//               <span>View All</span>
//               <TrendingUp className="h-4 w-4" />
//             </Link>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Product
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Category
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Quantity
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Expiry
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Status
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {products.map((product) => {
//                   const daysLeft = Math.ceil((new Date(product.dates.expiry) - new Date()) / (1000 * 60 * 60 * 24))
//                   const isExpiringSoon = daysLeft <= 3
//                   const isExpired = daysLeft < 0

//                   return (
//                     <tr key={product._id} className="hover:bg-gray-50">
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div>
//                           <div className="text-sm font-medium text-gray-900">{product.name}</div>
//                           <div className="text-sm text-gray-500">{product.batch}</div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
//                           {product.category}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                         {product.quantity} {product.unit}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                         {new Date(product.dates.expiry).toLocaleDateString()}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <span
//                           className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                             isExpired
//                               ? "bg-red-100 text-red-800"
//                               : isExpiringSoon
//                                 ? "bg-yellow-100 text-yellow-800"
//                                 : "bg-green-100 text-green-800"
//                           }`}
//                         >
//                           {isExpired ? "Expired" : isExpiringSoon ? "Expiring Soon" : "Fresh"}
//                         </span>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                         <Link to={`/product/${product._id}`} className="text-green-600 hover:text-green-900 mr-4">
//                           View
//                         </Link>
//                         <button className="text-blue-600 hover:text-blue-900">Edit</button>
//                       </td>
//                     </tr>
//                   )
//                 })}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ManagerDashboard


"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Package, AlertTriangle, DollarSign, BarChart3, Zap, Plus, TrendingUp, Shield, Award, Heart, Users, Calendar, MapPin, Phone, Star, Clock, Search, X } from 'lucide-react'
import { useAuth } from "../hooks/useAuth"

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

// Donation Selection Modal Component
const DonationSelectionModal = ({ isOpen, onClose, product, onDonationComplete }) => {

  const [selectedNGO, setSelectedNGO] = useState(null)
  const [quantity, setQuantity] = useState(10)
  const [notes, setNotes] = useState("")
  const [ngos, setNgos] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen) {
      fetchNGOs()
    }
  }, [isOpen])

  const fetchNGOs = async () => {
    try {
      const response = await apiRequest("/donations/ngos")
      setNgos(response.data?.ngos || [])
      if (response.data?.ngos?.length > 0) {
        setSelectedNGO(response.data.ngos[0])
      }
    } catch (error) {
      console.error("Failed to fetch NGOs:", error)
    }
  }

  const handleDonate = async () => {
    if (!selectedNGO || !product) return

    try {
      setLoading(true)
      const donationData = {
        productId: product._id,
        ngoId: selectedNGO._id,
        quantity,
        notes,
        scheduledBy: localStorage.getItem("userId") || "current_user"
      }

      const response = await apiRequest("/donations/create", {
        method: "POST",
        body: donationData
      })

      if (response.success) {
        onDonationComplete({
          ...response.data.donation,
          ngo: selectedNGO,
          quantity
        })
        onClose()
      }
    } catch (error) {
      alert(`❌ Failed to create donation: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Donate Product</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>

        {product && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900">{product.name}</h3>
            <p className="text-sm text-gray-600">
              Available: {product.quantity} {product.unit} • 
              Expires: {new Date(product.expiry_date || product.dates?.expiry).toLocaleDateString()}
            </p>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select NGO</label>
            <div className="grid grid-cols-1 gap-3 max-h-60 overflow-y-auto">
              {ngos.map((ngo) => (
                <div
                  key={ngo._id}
                  onClick={() => setSelectedNGO(ngo)}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedNGO?._id === ngo._id
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{ngo.name}</h4>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{ngo.distance}</span>
                        <Phone className="h-4 w-4 ml-3 mr-1" />
                        <span>{ngo.phone}</span>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{ngo.rating?.average || "4.5"}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Quantity to Donate</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              min="1"
              max={product?.quantity || 100}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Add any special instructions..."
            />
          </div>
        </div>

        <div className="flex justify-end space-x-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleDonate}
            disabled={loading || !selectedNGO}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 font-medium flex items-center"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating...
              </>
            ) : (
              <>
                <Heart className="h-4 w-4 mr-2" />
                Donate Now
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

const ManagerDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [mlLoading, setMlLoading] = useState(false)
  const [addingProduct, setAddingProduct] = useState(false)
  const [showDonationModal, setShowDonationModal] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [realFeedback, setRealFeedback] = useState([])

  // Mock user data - replace with actual auth context
  const data = useAuth();


  useEffect(() => {
    fetchDashboardData()
    fetchRealFeedback()
    const interval = setInterval(fetchDashboardData, 60000)

    return () => clearInterval(interval)
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [analyticsResponse, productsResponse] = await Promise.all([
        apiRequest("/analytics/dashboard?period=30"),
        apiRequest("/products?limit=10&sortBy=createdAt&sortOrder=desc")
      ])

      setDashboardData(analyticsResponse.data)
      setProducts(productsResponse.data?.products || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const fetchRealFeedback = async () => {
    try {
      // Simulate real feedback from Excel data
      const mockRealFeedback = [
        {
          id: "F001",
          productId: "P001",
          rating: 4,
          comment: "Very fresh and tasty",
          sentiment: "positive",
          freshnessScore: 0.9,
          date: "2025-01-10",
          customerName: "John D."
        },
        {
          id: "F002", 
          productId: "P002",
          rating: 2,
          comment: "Was already moldy",
          sentiment: "negative",
          freshnessScore: 0.2,
          date: "2025-01-09",
          customerName: "Sarah M."
        },
        {
          id: "F003",
          productId: "P003",
          rating: 5,
          comment: "Good shelf life",
          sentiment: "positive", 
          freshnessScore: 0.85,
          date: "2025-01-08",
          customerName: "Mike R."
        },
        {
          id: "F004",
          productId: "P004",
          rating: 3,
          comment: "Spoiled too early",
          sentiment: "negative",
          freshnessScore: 0.3,
          date: "2025-01-07",
          customerName: "Lisa K."
        }
      ]
      setRealFeedback(mockRealFeedback)
    } catch (error) {
      console.error("Failed to fetch real feedback:", error)
    }
  }

  const runMLPredictions = async () => {
    try {
      setMlLoading(true)
      const response = await apiRequest("/ml/batch-predict", {
        method: "POST",
        body: { limit: 50 }
      })

      if (response.success) {
        alert(`✅ ML predictions completed! Processed ${response.data?.summary?.processed || 0} products`)
        await fetchDashboardData()
      }
    } catch (err) {
      alert(`❌ ML prediction failed: ${err.message}`)
    } finally {
      setMlLoading(false)
    }
  }

  const addSampleProduct = async () => {
    try {
      setAddingProduct(true)
      const categories = ["Dairy", "Bakery", "Produce", "Meat", "Frozen"]
      const randomCategory = categories[Math.floor(Math.random() * categories.length)]
      
      const sampleProduct = {
        name: `${randomCategory} Product ${Date.now()}`,
        category: randomCategory.toLowerCase(),
        batch: `${randomCategory.substring(0, 3).toUpperCase()}-${Date.now()}`,
        quantity: Math.floor(Math.random() * 50) + 10,
        unit: "pieces",
        price: {
          original: Math.floor(Math.random() * 10) + 2.99,
          current: Math.floor(Math.random() * 10) + 2.99,
        },
        dates: {
          manufactured: new Date(Date.now() - Math.floor(Math.random() * 5) * 24 * 60 * 60 * 1000).toISOString(),
          expiry: new Date(Date.now() + Math.floor(Math.random() * 14 + 1) * 24 * 60 * 60 * 1000).toISOString(),
          received: new Date().toISOString(),
        },
        storage: {
          temperature: randomCategory === "Frozen" ? -18 : randomCategory === "Dairy" ? 4 : 20,
          humidity: Math.floor(Math.random() * 20) + 60,
          location: `${randomCategory} Section A`,
        },
        supplier: {
          name: `${randomCategory} Suppliers Co.`,
          contact: `+1-555-${Math.floor(Math.random() * 9000) + 1000}`,
        },
      }

      const response = await apiRequest("/products", {
        method: "POST",
        body: sampleProduct
      })

      if (response.success) {
        alert(`✅ Sample product "${sampleProduct.name}" added successfully!`)
        await fetchDashboardData()
      }
    } catch (err) {
      alert(`❌ Failed to add sample product: ${err.message}`)
    } finally {
      setAddingProduct(false)
    }
  }

  const handleQuickDonate = (product) => {
    setSelectedProduct(product)
    setShowDonationModal(true)
  }

  const handleDonationComplete = (donation) => {
    alert(`✅ Donation successful! ${donation.quantity} units donated to ${donation.ngo.name}`)
    fetchDashboardData()
    setShowDonationModal(false)
    setSelectedProduct(null)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-semibold">Loading manager dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4 font-semibold">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 font-semibold"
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
        {/* Manager Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-green-600" />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Manager Dashboard</h1>
                  <p className="text-gray-600 mt-1 font-medium">
                    Welcome back, {data.user.name|| "Manager"}! Full system access enabled.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex space-x-3">
              <Link
                to="/products"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 font-semibold"
              >
                <Package className="h-4 w-4" />
                <span>Manage Products</span>
              </Link>
              <button
                onClick={addSampleProduct}
                disabled={addingProduct}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2 disabled:opacity-50 font-semibold"
              >
                <Plus className="h-4 w-4" />
                <span>{addingProduct ? "Adding..." : "Add Product"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Manager Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-gray-600">Total Products</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalProducts || 0}</p>
                <p className="text-sm text-green-600 flex items-center mt-1 font-semibold">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Full Control
                </p>
              </div>
              <Package className="h-12 w-12 text-blue-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-gray-600">Critical Items</p>
                <p className="text-3xl font-bold text-red-600">{stats.criticalCount || 0}</p>
                <p className="text-sm text-red-600 flex items-center mt-1 font-semibold">
                  <AlertTriangle className="h-4 w-4 mr-1" />
                  Requires Action
                </p>
              </div>
              <AlertTriangle className="h-12 w-12 text-red-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-gray-600">Total Value</p>
                <p className="text-3xl font-bold text-green-600">${(stats.totalValue || 0).toLocaleString()}</p>
                <p className="text-sm text-green-600 flex items-center mt-1 font-semibold">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Inventory Worth
                </p>
              </div>
              <DollarSign className="h-12 w-12 text-green-600" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-gray-600">Risk Level</p>
                <p className="text-3xl font-bold text-orange-600">{Math.round(stats.avgSpoilageRisk || 0)}%</p>
                <p className="text-sm text-orange-600 flex items-center mt-1 font-semibold">
                  <BarChart3 className="h-4 w-4 mr-1" />
                  ML Prediction
                </p>
              </div>
              <BarChart3 className="h-12 w-12 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Manager Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Zap className="h-5 w-5 mr-2" />
              AI & ML Operations
            </h2>
            <div className="space-y-4">
              <button
                onClick={runMLPredictions}
                disabled={mlLoading}
                className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 font-semibold"
              >
                {mlLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Running ML Predictions...</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    <span>Run ML Predictions</span>
                  </>
                )}
              </button>
              <p className="text-sm text-gray-600 font-medium">
                Analyze all products using FreshTrack AI to predict spoilage risk and generate alerts.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              System Overview
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-bold">FreshTrack ML System</span>
                </div>
                <span className="text-green-600 text-sm font-bold">Active</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="font-bold">Excel Data Integration</span>
                </div>
                <span className="text-blue-600 text-sm font-bold">Live</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="font-bold">Gamification System</span>
                </div>
                <span className="text-purple-600 text-sm font-bold">Engaged</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Award className="h-5 w-5 mr-2" />
              Team Performance
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-semibold">Waste Reduction</span>
                <span className="font-bold text-green-600">85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }}></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 font-semibold">Donation Success</span>
                <span className="font-bold text-blue-600">92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "92%" }}></div>
              </div>
              <Link
                to="/gamification"
                className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2 font-semibold"
              >
                <Award className="h-4 w-4" />
                <span>View Champions</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Real Customer Feedback Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Real Customer Feedback Analysis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {realFeedback.map((feedback) => (
              <div key={feedback.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-sm ${i < feedback.rating ? "text-yellow-400" : "text-gray-300"}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold ${
                        feedback.sentiment === "positive"
                          ? "text-green-600 bg-green-100"
                          : feedback.sentiment === "negative"
                          ? "text-red-600 bg-red-100"
                          : "text-yellow-600 bg-yellow-100"
                      }`}
                    >
                      {feedback.sentiment}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 font-medium">{feedback.date}</span>
                </div>
                <p className="text-gray-700 font-medium mb-2">"{feedback.comment}"</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">- {feedback.customerName}</span>
                  <span className={`font-bold ${
                    feedback.freshnessScore > 0.7 ? "text-green-600" : 
                    feedback.freshnessScore > 0.4 ? "text-yellow-600" : "text-red-600"
                  }`}>
                    Freshness: {Math.round(feedback.freshnessScore * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Products */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Products</h2>
            <Link
              to="/products"
              className="text-green-600 hover:text-green-700 font-bold flex items-center space-x-1"
            >
              <span>View All</span>
              <TrendingUp className="h-4 w-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Expiry Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products.map((product) => {
                  const expiryDate = new Date(product.expiry_date || product.dates?.expiry)
                  const daysLeft = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24))
                  const isExpiringSoon = daysLeft <= 3
                  const isExpired = daysLeft < 0

                  return (
                    <tr key={product._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-bold text-gray-900">{product.name}</div>
                          <div className="text-sm text-gray-500 font-medium">{product.batch}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 capitalize">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
                        {product.quantity} {product.unit}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold">
                        <div className={isExpired ? "text-red-600" : isExpiringSoon ? "text-orange-600" : "text-gray-900"}>
                          {expiryDate.toLocaleDateString()}
                        </div>
                        <div className="text-xs text-gray-500 font-medium">
                          {isExpired ? "Expired" : `${daysLeft} days left`}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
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
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-bold">
                        <div className="flex space-x-2">
                          <Link 
                            to={`/product/${product._id}`} 
                            className="text-green-600 hover:text-green-900"
                          >
                            View
                          </Link>
                          <button 
                            onClick={() => handleQuickDonate(product)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            Donate
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Donation Selection Modal */}
      <DonationSelectionModal
        isOpen={showDonationModal}
        onClose={() => setShowDonationModal(false)}
        product={selectedProduct}
        onDonationComplete={handleDonationComplete}
      />
    </div>
  )
}

export default ManagerDashboard
