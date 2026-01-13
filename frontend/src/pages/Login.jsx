// "use client"

// import { useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { Leaf, Eye, EyeOff } from "lucide-react"

// const Login = ({ setIsAuthenticated, setUserRole }) => {
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [role, setRole] = useState("manager")
//   const [showPassword, setShowPassword] = useState(false)
//   const [isLoading, setIsLoading] = useState(false)
//   const navigate = useNavigate()

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setIsLoading(true)

//     // Simulate API call
//     setTimeout(() => {
//       setIsAuthenticated(true)
//       setUserRole(role)
//       setIsLoading(false)
//       navigate("/dashboard")
//     }, 1000)
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         <div className="text-center">
//           <div className="flex justify-center">
//             <Leaf className="h-12 w-12 text-green-600" />
//           </div>
//           <h2 className="mt-6 text-3xl font-bold text-gray-900">Welcome to FreshTrack</h2>
//           <p className="mt-2 text-sm text-gray-600">Sign in to your account to continue</p>
//         </div>

//         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//           <div className="bg-white p-8 rounded-xl shadow-lg space-y-6">
//             <div>
//               <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
//                 Role
//               </label>
//               <select
//                 id="role"
//                 value={role}
//                 onChange={(e) => setRole(e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
//               >
//                 <option value="manager">Store Manager</option>
//                 <option value="staff">Store Staff</option>
//                 <option value="ngo">NGO Partner</option>
//               </select>
//             </div>

//             <div>
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
//                 Email Address
//               </label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                 placeholder="Enter your email"
//               />
//             </div>

//             <div>
//               <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? "text" : "password"}
//                   required
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                   placeholder="Enter your password"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                 >
//                   {showPassword ? (
//                     <EyeOff className="h-4 w-4 text-gray-400" />
//                   ) : (
//                     <Eye className="h-4 w-4 text-gray-400" />
//                   )}
//                 </button>
//               </div>
//             </div>

//             <div className="flex items-center justify-between">
//               <div className="flex items-center">
//                 <input
//                   id="remember-me"
//                   name="remember-me"
//                   type="checkbox"
//                   className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
//                 />
//                 <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
//                   Remember me
//                 </label>
//               </div>
//               <a href="#" className="text-sm text-green-600 hover:text-green-500">
//                 Forgot password?
//               </a>
//             </div>

//             <button
//               type="submit"
//               disabled={isLoading}
//               className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//             >
//               {isLoading ? "Signing in..." : "Sign In"}
//             </button>
//           </div>
//         </form>

//         <div className="text-center">
//           <p className="text-sm text-gray-600">
//             Don't have an account?{" "}
//             <a href="#" className="text-green-600 hover:text-green-500 font-medium">
//               Contact your administrator
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login

// "use client"

// import { useState } from "react"
// import { useNavigate } from "react-router-dom"
// import { Leaf, Eye, EyeOff } from "lucide-react"
// import { useAuth } from "../hooks/useAuth"

// const Login = () => {
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [role, setRole] = useState("manager")
//   const [showPassword, setShowPassword] = useState(false)
//   const [isLoading, setIsLoading] = useState(false)
//   const [error, setError] = useState("")

//   const navigate = useNavigate()
//   const { login } = useAuth()

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setIsLoading(true)
//     setError("")

//     const result = await login({ email, password, role })

//     if (result.success) {
//       navigate("/dashboard")
//     } else {
//       setError(result.error)
//     }

//     setIsLoading(false)
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         <div className="text-center">
//           <div className="flex justify-center">
//             <Leaf className="h-12 w-12 text-green-600" />
//           </div>
//           <h2 className="mt-6 text-3xl font-bold text-gray-900">Welcome to FreshTrack</h2>
//           <p className="mt-2 text-sm text-gray-600">Sign in to your account to continue</p>
//         </div>

//         <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
//           <div className="bg-white p-8 rounded-xl shadow-lg space-y-6">
//             {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">{error}</div>}

//             <div>
//               <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
//                 Role
//               </label>
//               <select
//                 id="role"
//                 value={role}
//                 onChange={(e) => setRole(e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//               >
//                 <option value="manager">Store Manager</option>
//                 <option value="staff">Staff Member</option>
//                 <option value="ngo">NGO Representative</option>
          
//               </select>
//             </div>

//             <div>
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
//                 Email Address
//               </label>
//               <input
//                 id="email"
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                 placeholder="Enter your email"
//               />
//             </div>

//             <div>
//               <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   id="password"
//                   type={showPassword ? "text" : "password"}
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                   placeholder="Enter your password"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
//                 >
//                   {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={isLoading}
//               className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//             >
//               {isLoading ? "Signing in..." : "Sign In"}
//             </button>
//           </div>
//         </form>

//         <div className="text-center">
//           <div className="bg-white p-4 rounded-lg shadow-sm">
//             <h3 className="text-sm font-medium text-gray-700 mb-2">Demo Credentials</h3>
//             <div className="text-xs text-gray-600 space-y-1">
//               <p>
//                 <strong>Manager:</strong> manager@freshtrack.com / password123
//               </p>
//               <p>
//                 <strong>Staff:</strong> staff@freshtrack.com / password123
//               </p>
//               <p>
//                 <strong>NGO:</strong> ngo@freshtrack.com / password123
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login


"use client"

import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Package, Shield, Eye, Heart, EyeOff, Leaf } from "lucide-react"
import { useAuth } from "../hooks/useAuth"

const Login = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "", role: "manager" })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const result = await login(credentials)
      console.log(result)
      if (result.success) {
        navigate("/dashboard")
      } else {
        setError(result.error || "Login failed")
        navigate('/')
      }
    } catch (error) {
      setError("Login failed: " + error.message)
    } finally {
      setLoading(false)
    }
  }

  const quickLogin = (role) => {
    const demoCredentials = {
      manager: { email: "manager@freshtrack.com", password: "password123", role: "manager" },
      staff: { email: "staff@freshtrack.com", password: "password123", role: "staff" },
      ngo: { email: "ngo@freshtrack.com", password: "password123", role: "ngo" },
    }
    setCredentials(demoCredentials[role])
  }

  const getRoleIcon = (role) => {
    switch (role) {
      case "manager":
        return Shield
      case "staff":
        return Package
      case "ngo":
        return Heart
      default:
        return Eye
    }
  }

  const getRoleColor = (role) => {
    switch (role) {
      case "manager":
        return "from-green-500 to-green-600"
      case "staff":
        return "from-blue-500 to-blue-600"
      case "ngo":
        return "from-purple-500 to-purple-600"
      default:
        return "from-gray-500 to-gray-600"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="inline-block">
            <div className="mx-auto h-16 w-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Leaf className="h-10 w-10 text-white" />
            </div>
          </Link>
          <h2 className="mt-2 text-4xl font-extrabold text-gray-900">FreshTrack</h2>
          {/* <p className="mt-2 text-lg text-gray-600">AI-Powered Waste Reduction System</p> */}
          {/* <p className="mt-1 text-sm text-gray-500">Real-time gamification & Excel data integration</p> */}
        </div>

        {/* Login Form */}
        <div className="bg-gray-200 rounded-2xl shadow-xl p-8 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                Select Your Role
              </label>
              <select
                id="role"
                value={credentials.role}
                onChange={(e) => setCredentials({ ...credentials, role: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
              >
                <option value="manager">🛡️ Store Manager (Full Access)</option>
                <option value="staff">📦 Staff Member (Limited Access)</option>
                <option value="ngo">❤️ NGO Representative (Donation Access)</option>
              </select>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-gradient-to-r ${getRoleColor(credentials.role)} text-white py-3 px-4 rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 font-medium transition-all duration-200 transform hover:scale-105`}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                `Sign in as ${credentials.role.charAt(0).toUpperCase() + credentials.role.slice(1)}`
              )}
            </button>
          </form>

          {/* Quick Demo Login */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 font-medium">Quick Demo Access</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3">
              {["manager", "staff", "ngo"].map((role) => {
                const Icon = getRoleIcon(role)
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => quickLogin(role)}
                    className={`w-full inline-flex justify-center items-center px-4 py-3 border-2 border-gray-200 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div className="font-semibold capitalize">{role} Demo</div>
                      <div className="text-xs text-gray-500">
                        {role === "manager" && "Full system access"}
                        {role === "staff" && "Product monitoring"}
                        {role === "ngo" && "Donation management"}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Demo Credentials */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Demo Credentials</h3>
            <div className="text-xs text-gray-600 space-y-1">
              <p>
                <strong>Manager:</strong> manager@freshtrack.com / password123
              </p>
              <p>
                <strong>Staff:</strong> staff@freshtrack.com / password123
              </p>
              <p>
                <strong>NGO:</strong> ngo@freshtrack.com / password123
              </p>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link to="/signup" className="font-medium text-green-600 hover:text-green-500">
                Sign up here
              </Link>
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="text-center text-sm text-gray-500">
          <p>✨ Real Excel Data Integration • 🎮 Gamification • 🤖 AI Predictions</p>
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <Link to="/" className="text-sm text-gray-600 hover:text-green-600 transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Login
