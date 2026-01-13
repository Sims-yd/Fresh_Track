// Enhanced permission middleware for role-based access control
const permissions = {
  // Store Manager - Full access
  manager: {
    products: ["create", "read", "update", "delete", "discount", "predict"],
    analytics: ["read", "export"],
    donations: ["create", "read", "update", "delete", "schedule"],
    alerts: ["create", "read", "update", "delete", "acknowledge"],
    users: ["read", "update"],
    gamification: ["read", "update", "manage"],
    ml: ["predict", "batch-predict", "model-info"],
    reports: ["generate", "read", "export"],
  },

  // Staff Member - Limited access
  staff: {
    products: ["read", "update", "predict"], // Cannot create or delete
    analytics: ["read"],
    donations: ["read", "create"], // Can create donations but not manage
    alerts: ["read", "acknowledge"],
    gamification: ["read", "participate"],
    ml: ["predict"], // Limited ML access
    reports: ["read"],
  },

  // NGO Representative - Very limited access
  ngo: {
    donations: ["read", "update"], // Only their own donations
    analytics: ["read"], // Limited analytics
    gamification: ["read"],
    products: ["read"], // Read-only access to available products
    alerts: ["read"], // Only donation-related alerts
  },
}

const checkPermission = (resource, action) => {
  return (req, res, next) => {
    try {
      const userRole = req.user?.role
      const userPermissions = permissions[userRole]

      if (!userPermissions) {
        return res.status(403).json({
          success: false,
          message: "Invalid user role",
        })
      }

      const resourcePermissions = userPermissions[resource]
      if (!resourcePermissions || !resourcePermissions.includes(action)) {
        return res.status(403).json({
          success: false,
          message: `Access denied. Insufficient permissions for ${action} on ${resource}`,
        })
      }

      next()
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Permission check failed",
        error: error.message,
      })
    }
  }
}

const filterDataByRole = (data, userRole, resource, req) => {
  // Filter data based on user role
  switch (userRole) {
    case "ngo":
      // NGOs only see their own donations and available products
      if (resource === "donations") {
        return data.filter((item) => item.ngoId === req.user.id)
      }
      if (resource === "products") {
        return data.filter((item) => item.predictions?.spoilageRisk >= 50)
      }
      break
    case "staff":
      // Staff see all data but with limited actions
      return data
    case "manager":
      // Managers see everything
      return data
    default:
      return []
  }
  return data
}

module.exports = { checkPermission, filterDataByRole, permissions }
