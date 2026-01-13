// "use client"
// import { useState } from "react"
// import { Link, useNavigate } from "react-router-dom"
// import { Leaf, Menu, X, User, LogOut } from "lucide-react"
// import { useAuth } from "../hooks/useAuth"

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false)
//   const [showUserMenu, setShowUserMenu] = useState(false)
//   const { user, isAuthenticated, logout } = useAuth()
//   const navigate = useNavigate()

//   const handleLogout = async () => {
//     await logout()
//     navigate("/")
//     setShowUserMenu(false)
//   }

//   const navigation = [
//     { name: "Home", href: "/" },
//     { name: "About", href: "/about" },
//     { name: "Contact", href: "/contact" },
//   ]

//   const authenticatedNavigation = [
//     { name: "Dashboard", href: "/dashboard" },
//     { name: "Analytics", href: "/analytics" },
//     { name: "Donations", href: "/donations" },
//     { name: "Alerts", href: "/alerts" },
//   ]

//   return (
//     <nav className="bg-white shadow-lg sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16">
//           <div className="flex items-center">
//             <Link to="/" className="flex items-center space-x-2">
//               <Leaf className="h-8 w-8 text-green-600" />
//               <span className="text-xl font-bold text-gray-900">FreshTrack</span>
//             </Link>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {isAuthenticated
//               ? authenticatedNavigation.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.href}
//                     className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
//                   >
//                     {item.name}
//                   </Link>
//                 ))
//               : navigation.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.href}
//                     className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
//                   >
//                     {item.name}
//                   </Link>
//                 ))}

//             {isAuthenticated ? (
//               <div className="relative">
//                 <button
//                   onClick={() => setShowUserMenu(!showUserMenu)}
//                   className="flex items-center space-x-2 text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
//                 >
//                   <User className="h-5 w-5" />
//                   <span>{user?.name || "User"}</span>
//                 </button>

//                 {showUserMenu && (
//                   <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
//                     <div className="px-4 py-2 text-sm text-gray-700 border-b">
//                       <div className="font-medium">{user?.name}</div>
//                       <div className="text-gray-500">{user?.email}</div>
//                       <div className="text-xs text-green-600 capitalize">{user?.role}</div>
//                     </div>
//                     <button
//                       onClick={handleLogout}
//                       className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                     >
//                       <LogOut className="h-4 w-4 mr-2" />
//                       Sign out
//                     </button>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <div className="flex items-center space-x-4">
//                 <Link
//                   to="/login"
//                   className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
//                 >
//                   Sign In
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="bg-green-600 text-white hover:bg-green-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
//                 >
//                   Sign Up
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-gray-700 hover:text-green-600 focus:outline-none focus:text-green-600"
//             >
//               {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <div className="md:hidden">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
//             {isAuthenticated
//               ? authenticatedNavigation.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.href}
//                     className="text-gray-700 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
//                     onClick={() => setIsOpen(false)}
//                   >
//                     {item.name}
//                   </Link>
//                 ))
//               : navigation.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.href}
//                     className="text-gray-700 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
//                     onClick={() => setIsOpen(false)}
//                   >
//                     {item.name}
//                   </Link>
//                 ))}

//             {isAuthenticated ? (
//               <div className="border-t pt-4">
//                 <div className="px-3 py-2">
//                   <div className="text-base font-medium text-gray-800">{user?.name}</div>
//                   <div className="text-sm text-gray-500">{user?.email}</div>
//                   <div className="text-xs text-green-600 capitalize">{user?.role}</div>
//                 </div>
//                 <button
//                   onClick={handleLogout}
//                   className="flex items-center w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-green-600 transition-colors"
//                 >
//                   <LogOut className="h-5 w-5 mr-2" />
//                   Sign out
//                 </button>
//               </div>
//             ) : (
//               <div className="border-t pt-4 space-y-1">
//                 <Link
//                   to="/login"
//                   className="text-gray-700 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium transition-colors"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   Sign In
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="bg-green-600 text-white hover:bg-green-700 block px-3 py-2 rounded-md text-base font-medium transition-colors mx-3"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   Sign Up
//                 </Link>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </nav>
//   )
// }

// export default Navbar


// "use client"
// import { useState } from "react"
// import { Link, useNavigate, useLocation } from "react-router-dom"
// import { Leaf, Menu, X, User, LogOut, Bell, Trophy, Zap, BarChart3, Heart } from "lucide-react"
// import { useAuth } from "../hooks/useAuth"
// import NotificationCenter from "./NotificationCenter"

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false)
//   const [showUserMenu, setShowUserMenu] = useState(false)
//   const { user, isAuthenticated, logout } = useAuth()
//   const navigate = useNavigate()
//   const location = useLocation()

//   const handleLogout = async () => {
//     await logout()
//     navigate("/")
//     setShowUserMenu(false)
//   }

//   const navigation = [
//     { name: "Home", href: "/" },
//     { name: "About", href: "/about" },
//     { name: "Contact", href: "/contact" },
//   ]

//   const authenticatedNavigation = [
//     { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
//     { name: "Products", href: "/products", icon: Leaf },
//     { name: "Analytics", href: "/analytics", icon: BarChart3 },
//     { name: "Donations", href: "/donations", icon: Heart },
//     { name: "Alerts", href: "/alerts", icon: Bell },
//     { name: "Champions", href: "/gamification", icon: Trophy },
//   ]

//   const isActive = (href) => location.pathname === href

//   return (
//     <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-200">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16">
//           <div className="flex items-center">
//             <Link to="/" className="flex items-center space-x-2">
//               <div className="p-2 bg-green-100 rounded-lg">
//                 <Leaf className="h-6 w-6 text-green-600" />
//               </div>
//               <div>
//                 <span className="text-xl font-bold text-gray-900">FreshTrack</span>
//                 <div className="text-xs text-green-600 font-medium">AI-Powered Waste Reduction</div>
//               </div>
//             </Link>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-1">
//             {isAuthenticated
//               ? authenticatedNavigation.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.href}
//                     className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
//                       isActive(item.href)
//                         ? "text-green-600 bg-green-50 shadow-sm"
//                         : "text-gray-700 hover:text-green-600 hover:bg-green-50"
//                     }`}
//                   >
//                     <item.icon className="h-4 w-4" />
//                     <span>{item.name}</span>
//                   </Link>
//                 ))
//               : navigation.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.href}
//                     className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
//                       isActive(item.href)
//                         ? "text-green-600 bg-green-50"
//                         : "text-gray-700 hover:text-green-600 hover:bg-green-50"
//                     }`}
//                   >
//                     {item.name}
//                   </Link>
//                 ))}

//             {isAuthenticated ? (
//               <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-200">
//                 {/* Notification Center */}
//                 <NotificationCenter />

//                 {/* Quick Actions */}
//                 <div className="flex items-center space-x-2">
//                   <Link
//                     to="/gamification"
//                     className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
//                     title="View Leaderboard"
//                   >
//                     <Trophy className="h-5 w-5" />
//                   </Link>
//                   <button
//                     className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
//                     title="Run ML Predictions"
//                   >
//                     <Zap className="h-5 w-5" />
//                   </button>
//                 </div>

//                 {/* User Menu */}
//                 <div className="relative">
//                   <button
//                     onClick={() => setShowUserMenu(!showUserMenu)}
//                     className="flex items-center space-x-2 text-gray-700 hover:text-green-600 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-green-50"
//                   >
//                     <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
//                       <User className="h-4 w-4 text-white" />
//                     </div>
//                     <div className="text-left">
//                       <div className="text-sm font-medium">{user?.name || "User"}</div>
//                       <div className="text-xs text-green-600 capitalize">{user?.role || "Manager"}</div>
//                     </div>
//                   </button>

//                   {showUserMenu && (
//                     <>
//                       <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
//                         {/* User Info */}
//                         <div className="px-4 py-3 border-b border-gray-200">
//                           <div className="flex items-center space-x-3">
//                             <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
//                               <User className="h-5 w-5 text-white" />
//                             </div>
//                             <div>
//                               <div className="font-medium text-gray-900">{user?.name}</div>
//                               <div className="text-sm text-gray-500">{user?.email}</div>
//                               <div className="text-xs text-green-600 capitalize font-medium">{user?.role}</div>
//                             </div>
//                           </div>
//                         </div>

//                         {/* Quick Stats */}
//                         <div className="px-4 py-3 border-b border-gray-200">
//                           <div className="text-xs text-gray-500 mb-2">Your Impact Today</div>
//                           <div className="grid grid-cols-2 gap-3 text-xs">
//                             <div className="text-center">
//                               <div className="font-bold text-green-600">2,450</div>
//                               <div className="text-gray-500">Points</div>
//                             </div>
//                             <div className="text-center">
//                               <div className="font-bold text-blue-600">Level 7</div>
//                               <div className="text-gray-500">Rank #3</div>
//                             </div>
//                           </div>
//                         </div>

//                         {/* Menu Items */}
//                         <div className="py-1">
//                           <Link
//                             to="/dashboard"
//                             className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                             onClick={() => setShowUserMenu(false)}
//                           >
//                             <BarChart3 className="h-4 w-4 mr-3" />
//                             Dashboard
//                           </Link>
//                           <Link
//                             to="/gamification"
//                             className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                             onClick={() => setShowUserMenu(false)}
//                           >
//                             <Trophy className="h-4 w-4 mr-3" />
//                             Leaderboard
//                           </Link>
//                           <button
//                             onClick={handleLogout}
//                             className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                           >
//                             <LogOut className="h-4 w-4 mr-3" />
//                             Sign out
//                           </button>
//                         </div>
//                       </div>
//                       <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)}></div>
//                     </>
//                   )}
//                 </div>
//               </div>
//             ) : (
//               <div className="flex items-center space-x-4 ml-4">
//                 <Link
//                   to="/login"
//                   className="text-gray-700 hover:text-green-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-green-50"
//                 >
//                   Sign In
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md"
//                 >
//                   Sign Up
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden flex items-center space-x-2">
//             {isAuthenticated && <NotificationCenter />}
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-gray-700 hover:text-green-600 focus:outline-none focus:text-green-600 p-2 rounded-lg hover:bg-green-50"
//             >
//               {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <div className="md:hidden border-t border-gray-200">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
//             {isAuthenticated
//               ? authenticatedNavigation.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.href}
//                     className={`flex items-center space-x-3 px-3 py-3 rounded-lg text-base font-medium transition-colors ${
//                       isActive(item.href)
//                         ? "text-green-600 bg-green-50"
//                         : "text-gray-700 hover:text-green-600 hover:bg-green-50"
//                     }`}
//                     onClick={() => setIsOpen(false)}
//                   >
//                     <item.icon className="h-5 w-5" />
//                     <span>{item.name}</span>
//                   </Link>
//                 ))
//               : navigation.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.href}
//                     className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
//                       isActive(item.href)
//                         ? "text-green-600 bg-green-50"
//                         : "text-gray-700 hover:text-green-600 hover:bg-green-50"
//                     }`}
//                     onClick={() => setIsOpen(false)}
//                   >
//                     {item.name}
//                   </Link>
//                 ))}

//             {isAuthenticated ? (
//               <div className="border-t border-gray-200 pt-4 mt-4">
//                 {/* Mobile User Info */}
//                 <div className="px-3 py-3 bg-gray-50 rounded-lg mb-3">
//                   <div className="flex items-center space-x-3">
//                     <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
//                       <User className="h-5 w-5 text-white" />
//                     </div>
//                     <div>
//                       <div className="text-base font-medium text-gray-800">{user?.name}</div>
//                       <div className="text-sm text-gray-500">{user?.email}</div>
//                       <div className="text-xs text-green-600 capitalize font-medium">{user?.role}</div>
//                     </div>
//                   </div>

//                   {/* Mobile Quick Stats */}
//                   <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
//                     <div className="text-center bg-white rounded p-2">
//                       <div className="font-bold text-green-600">2,450</div>
//                       <div className="text-gray-500">Points</div>
//                     </div>
//                     <div className="text-center bg-white rounded p-2">
//                       <div className="font-bold text-blue-600">Level 7</div>
//                       <div className="text-gray-500">Rank #3</div>
//                     </div>
//                   </div>
//                 </div>

//                 <button
//                   onClick={handleLogout}
//                   className="flex items-center w-full text-left px-3 py-3 text-base font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
//                 >
//                   <LogOut className="h-5 w-5 mr-3" />
//                   Sign out
//                 </button>
//               </div>
//             ) : (
//               <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
//                 <Link
//                   to="/login"
//                   className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 transition-colors"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   Sign In
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="block bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 px-3 py-3 rounded-lg text-base font-medium transition-colors mx-0"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   Sign Up
//                 </Link>
//               </div>
//             )}
//           </div>
//         </div>
//       )}
//     </nav>
//   )
// }

// export default Navbar

"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  Package,
  BarChart3,
  Heart,
  AlertTriangle,
  Award,
  Bell,
  User,
  LogOut,
  Shield,
  Eye,
  Users,
  Leaf,
  Menu,
  X,
  Home,
  Info,
  Phone,
  Zap,
} from "lucide-react"
import { useAuth } from "../hooks/useAuth"

const RoleBasedNavbar = () => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  // Only show authenticated navbar if user is logged in
  const isAuthenticated = !!user

  // Public navigation for non-authenticated users
  const publicNavigation = [
    { name: "Home", href: "/", icon: Home },
    { name: "About", href: "/about", icon: Info },
    { name: "Contact", href: "/contact", icon: Phone },
  ]

  // Role-based navigation items for authenticated users
  const getNavItems = () => {
    if (!isAuthenticated) return []

    const baseItems = [{ path: "/dashboard", label: "Dashboard", icon: BarChart3 }]

    switch (user?.role) {
      case "manager":
        return [
          ...baseItems,
          { path: "/products", label: "Products", icon: Package },
          { path: "/analytics", label: "Analytics", icon: BarChart3 },
          { path: "/donations", label: "Donations", icon: Heart },
          { path: "/alerts", label: "Alerts", icon: AlertTriangle },
          // { path: "/gamification", label: "Champions", icon: Award },
          // { path: "/users", label: "Users", icon: Users },
        ]

      case "staff":
        return [
          ...baseItems,
          { path: "/products", label: "Products", icon: Eye },
          { path: "/donations", label: "Donations", icon: Heart },
          { path: "/analytics", label: "Analytics", icon: BarChart3 },
          { path: "/alerts", label: "My Alerts", icon: AlertTriangle },
          { path: "/gamification", label: "My Progress", icon: Award },
        ]

      case "ngo":
        return [
          ...baseItems,
          { path: "/donations", label: "My Donations", icon: Heart },
          { path: "/analytics", label: "Impact", icon: BarChart3 },
          { path: "/gamification", label: "Community", icon: Award },
        ]

      default:
        return baseItems
    }
  }

  const navItems = getNavItems()

  const getRoleColor = () => {
    switch (user?.role) {
      case "manager":
        return "text-green-600 bg-green-100"
      case "staff":
        return "text-blue-600 bg-blue-100"
      case "ngo":
        return "text-purple-600 bg-purple-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const getRoleIcon = () => {
    switch (user?.role) {
      case "manager":
        return Shield
      case "staff":
        return Package
      case "ngo":
        return Heart
      default:
        return User
    }
  }

  const getRoleBadge = () => {
    switch (user?.role) {
      case "manager":
        return "🛡️ Manager"
      case "staff":
        return "📦 Staff"
      case "ngo":
        return "❤️ NGO"
      default:
        return "👤 User"
    }
  }

  const RoleIcon = getRoleIcon()
  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-blue-50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center mr-6">
            <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  FreshTrack
                </h1>
                {/* <p className="text-xs text-gray-500 font-medium">AI-Powered Waste Reduction</p> */}
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {isAuthenticated ? (
              // Authenticated Navigation
              <>
                {navItems.map((item) => {
                  const Icon = item.icon
                  const itemIsActive = isActive(item.path)
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        itemIsActive
                          ? `${getRoleColor()} shadow-md transform scale-105`
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </>
            ) : (
              // Public Navigation
              <>
                {publicNavigation.map((item) => {
                  const Icon = item.icon
                  const itemIsActive = isActive(item.href)
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center space-x-1 px-2 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        itemIsActive
                          ? "text-green-600 bg-green-50 shadow-md"
                          : "text-gray-600 hover:text-green-600 hover:bg-green-50"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  )
                })}
              </>
            )}
          </div>

          {/* Right side - Auth dependent */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              // Authenticated User Menu
              <>
                {/* Notifications */}
                <Link
                  to="/alerts"
                  className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                    3
                  </span>
                </Link>

                {/* Quick Actions */}
                <Link
                  to="/gamification"
                  className="p-2 text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                  title="View Champions"
                >
                  <Award className="h-5 w-5" />
                </Link>

                {user?.role === "manager" && (
                  <button
                    className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                    title="Run ML Predictions"
                  >
                    <Zap className="h-5 w-5" />
                  </button>
                )}

                {/* User Profile */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className={`p-2 rounded-full ${getRoleColor()}`}>
                      <RoleIcon className="h-4 w-4" />
                    </div>
                    <div className="text-left hidden sm:block">
                      <p className="text-sm font-semibold text-gray-900">{user?.name || "User"}</p>
                      <p className="text-xs text-gray-500">{getRoleBadge()}</p>
                    </div>
                  </button>

                  {/* Dropdown Menu */}
                  {showUserMenu && (
                    <>
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg py-2 z-50 border border-gray-200">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-base font-semibold text-blue-700">{user?.name || "User"}</p>
                          <p className="text-sm font-medium text-gray-700 ">{user?.email}</p>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-medium mt-2 ${getRoleColor()}`}
                          >
                            {getRoleBadge()}
                          </span>
                        </div>

                        <div className="py-2">
                          <Link
                            to="/gamification"
                            className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <Award className="inline h-4 w-4 mr-3" />
                            My Progress
                          </Link>
                          <Link
                            to="/profile"
                            className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                            onClick={() => setShowUserMenu(false)}
                          >
                            <User className="inline h-4 w-4 mr-3" />
                            Profile Settings
                          </Link>
                        </div>

                        <div className="border-t border-gray-100 py-2">
                          <button
                            onClick={() => {
                              logout()
                              setShowUserMenu(false)
                            }}
                            className="flex items-center w-full px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-200"
                          >
                            <LogOut className="inline h-4 w-4 mr-3" />
                            Sign Out
                          </button>
                        </div>
                      </div>
                      <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)}></div>
                    </>
                  )}
                </div>
              </>
            ) : (
              // Public Auth Buttons
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-green-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-green-50"
                >
                  Sign In
                </Link>
                <Link
                  to="/login"
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md transform hover:scale-105"
                >
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
            >
              {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="space-y-2">
              {isAuthenticated ? (
                // Authenticated Mobile Menu
                <>
                  {navItems.map((item) => {
                    const Icon = item.icon
                    const itemIsActive = isActive(item.path)
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setShowMobileMenu(false)}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                          itemIsActive ? `${getRoleColor()}` : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}

                  {/* Mobile User Info */}
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="px-4 py-3 bg-gray-50 rounded-lg mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${getRoleColor()}`}>
                          <RoleIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-base font-medium text-gray-800">{user?.name}</p>
                          <p className="text-sm text-gray-500">{user?.email}</p>
                          <p className="text-xs text-green-600 capitalize font-medium">{user?.role}</p>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        logout()
                        setShowMobileMenu(false)
                      }}
                      className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <LogOut className="h-5 w-5 mr-3" />
                      Sign Out
                    </button>
                  </div>
                </>
              ) : (
                // Public Mobile Menu
                <>
                  {publicNavigation.map((item) => {
                    const Icon = item.icon
                    const itemIsActive = isActive(item.href)
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => setShowMobileMenu(false)}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                          itemIsActive
                            ? "text-green-600 bg-green-50"
                            : "text-gray-600 hover:text-green-600 hover:bg-green-50"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{item.name}</span>
                      </Link>
                    )
                  })}

                  <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
                    <Link
                      to="/login"
                      onClick={() => setShowMobileMenu(false)}
                      className="block px-4 py-3 rounded-lg text-sm font-medium text-gray-700 hover:text-green-600 hover:bg-green-50 transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/login"
                      onClick={() => setShowMobileMenu(false)}
                      className="block bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800 px-4 py-3 rounded-lg text-sm font-medium transition-colors"
                    >
                      Get Started
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default RoleBasedNavbar


