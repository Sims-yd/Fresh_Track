const express = require("express")
const Alert = require("../models/Alert")
const { auth } = require("../middleware/auth")
const { checkPermission, filterDataByRole } = require("../middleware/permissions")
const excelDataService = require("../services/enhancedExcelDataService")
const router = express.Router()

// Get all alerts with role-based filtering
router.get("/", auth, checkPermission("alerts", "read"), async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      type,
      severity,
      status = "active",
      sortBy = "createdAt",
      sortOrder = "desc",
    } = req.query

    // Build filter
    const filter = { storeId: req.user.storeId }
    if (type) filter.type = type
    if (severity) filter.severity = severity
    if (status !== "all") filter.status = status

    // Role-based filtering
    if (req.user.role === "ngo") {
      filter.type = "donation" // NGOs only see donation alerts
    }

    // Build sort
    const sort = {}
    sort[sortBy] = sortOrder === "desc" ? -1 : 1

    // Execute query
    const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)
    const [alerts, total] = await Promise.all([
      Alert.find(filter)
        .populate("productId", "name category batch")
        .populate("userId", "name")
        .sort(sort)
        .skip(skip)
        .limit(Number.parseInt(limit)),
      Alert.countDocuments(filter),
    ])

    // Transform alerts for frontend
    const transformedAlerts = alerts.map((alert) => ({
      id: alert._id,
      title: alert.title,
      message: alert.message,
      type: alert.type,
      severity: alert.severity,
      status: alert.status,
      timestamp: alert.createdAt,
      isRead: alert.status !== "active",
      productId: alert.productId?._id,
      productName: alert.productId?.name,
      metadata: alert.metadata,
      actions: generateAlertActions(alert),
      confidence: alert.metadata?.confidence || 85,
    }))

    // Calculate summary
    const summary = await Alert.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          unread: { $sum: { $cond: [{ $eq: ["$status", "active"] }, 1, 0] } },
          critical: { $sum: { $cond: [{ $eq: ["$severity", "critical"] }, 1, 0] } },
          warning: { $sum: { $cond: [{ $eq: ["$severity", "high"] }, 1, 0] } },
        },
      },
    ])

    res.json({
      success: true,
      data: {
        alerts: transformedAlerts,
        summary: summary[0] || { total: 0, unread: 0, critical: 0, warning: 0 },
        pagination: {
          current: Number.parseInt(page),
          pages: Math.ceil(total / Number.parseInt(limit)),
          total,
        },
      },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch alerts",
      error: error.message,
    })
  }
})

// Acknowledge alert
router.put("/:id/acknowledge", auth, checkPermission("alerts", "acknowledge"), async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id)
    if (!alert) {
      return res.status(404).json({
        success: false,
        message: "Alert not found",
      })
    }

    // Check if user can acknowledge this alert
    if (req.user.role === "ngo" && alert.type !== "donation") {
      return res.status(403).json({
        success: false,
        message: "Cannot acknowledge this alert",
      })
    }

    alert.status = "acknowledged"
    alert.acknowledgedBy = req.user._id
    alert.acknowledgedAt = new Date()
    await alert.save()

    // Award points for acknowledging alerts
    await awardPoints(req.user._id, "alert_resolved", 1)

    res.json({
      success: true,
      message: "Alert acknowledged successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to acknowledge alert",
      error: error.message,
    })
  }
})

// Dismiss alert
router.delete("/:id", auth, checkPermission("alerts", "delete"), async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id)
    if (!alert) {
      return res.status(404).json({
        success: false,
        message: "Alert not found",
      })
    }

    // Only managers can delete alerts
    if (req.user.role !== "manager") {
      return res.status(403).json({
        success: false,
        message: "Only managers can dismiss alerts",
      })
    }

    alert.status = "dismissed"
    await alert.save()

    res.json({
      success: true,
      message: "Alert dismissed successfully",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to dismiss alert",
      error: error.message,
    })
  }
})

// Create alert (for system use)
router.post("/", auth, checkPermission("alerts", "create"), async (req, res) => {
  try {
    const alertData = {
      ...req.body,
      userId: req.user._id,
      storeId: req.user.storeId,
    }

    const alert = new Alert(alertData)
    await alert.save()

    res.status(201).json({
      success: true,
      message: "Alert created successfully",
      data: { alert },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create alert",
      error: error.message,
    })
  }
})

// Helper function to generate alert actions
function generateAlertActions(alert) {
  const actions = []

  switch (alert.type) {
    case "spoilage":
      if (alert.metadata?.spoilageRisk > 70) {
        actions.push("Donate Now", "Apply Discount")
      } else {
        actions.push("Monitor", "Update Status")
      }
      break
    case "donation":
      actions.push("Schedule Pickup", "Contact NGO")
      break
    case "expiry":
      actions.push("Quick Sale", "Donate")
      break
    default:
      actions.push("View Details")
  }

  return actions
}

// Helper function to award points
async function awardPoints(userId, action, value = 1) {
  try {
    await fetch(`${process.env.API_BASE_URL || "http://localhost:5003"}/api/gamification/award-points`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${generateSystemToken(userId)}`,
      },
      body: JSON.stringify({ action, value }),
    })
  } catch (error) {
    console.error("Failed to award points:", error)
  }
}

// Helper function to generate system token (simplified)
function generateSystemToken(userId) {
  // In real implementation, generate proper JWT
  return "system_token"
}

module.exports = router
