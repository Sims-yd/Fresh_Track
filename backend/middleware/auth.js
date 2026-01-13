const jwt = require("jsonwebtoken")
const User = require("../models/User")

const auth = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "")

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.userId).select("-password")

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid token.",
      })
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Account is deactivated.",
      })
    }

    req.user = user
    next()
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid token.",
    })
  }
}

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Access denied.",
      })
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Insufficient permissions.",
      })
    }

    next()
  }
}

module.exports = { auth, authorize }


// "use client"

// import { createContext, useContext, useState, useEffect } from "react"

// const AuthContext = createContext()

// export const useAuth = () => {
//   const context = useContext(AuthContext)
//   if (!context) {
//     throw new Error("useAuth must be used within an AuthProvider")
//   }
//   return context
// }

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     checkAuth()
//   }, [])

//   const checkAuth = async () => {
//     try {
//       const token = localStorage.getItem("token")
//       const storedUser = localStorage.getItem("user")

//       if (token && storedUser) {
//         setUser(JSON.parse(storedUser))
//       }
//     } catch (error) {
//       localStorage.removeItem("token")
//       localStorage.removeItem("user")
//     } finally {
//       setLoading(false)
//     }
//   }

//   const login = async (credentials) => {
//     try {
//       // Mock authentication for demo
//       const mockUsers = {
//         "manager@freshtrack.com": {
//           _id: "manager_001",
//           name: "Store Manager",
//           email: "manager@freshtrack.com",
//           role: "manager",
//         },
//         "staff@freshtrack.com": {
//           _id: "staff_001",
//           name: "Staff Member",
//           email: "staff@freshtrack.com",
//           role: "staff",
//         },
//         "ngo@freshtrack.com": {
//           _id: "ngo_001",
//           name: "NGO Representative",
//           email: "ngo@freshtrack.com",
//           role: "ngo",
//         },
//       }

//       const user = mockUsers[credentials.email]
//       if (user && credentials.password === "password123") {
//         const token = `mock_token_${user._id}_${Date.now()}`

//         localStorage.setItem("token", token)
//         localStorage.setItem("user", JSON.stringify(user))
//         setUser(user)

//         return { success: true, user, token }
//       } else {
//         return { success: false, error: "Invalid credentials" }
//       }
//     } catch (error) {
//       return { success: false, error: error.message }
//     }
//   }

//   const logout = async () => {
//     try {
//       localStorage.removeItem("token")
//       localStorage.removeItem("user")
//       setUser(null)
//     } catch (error) {
//       console.error("Logout error:", error)
//     }
//   }

//   const value = {
//     user,
//     loading,
//     login,
//     logout,
//     checkAuth,
//   }

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
// }
