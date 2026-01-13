"use client"

import { useState, useEffect } from "react"
import { AlertTriangle, CheckCircle, Clock, X, Zap } from "lucide-react"
import { alertsAPI } from "../utils/api"
import { useAuth } from "../hooks/useAuth"

const RealTimeAlerts = () => {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")
  const { user } = useAuth()

  useEffect(() => {
    fetchAlerts()
    // Set up real-time polling
    const interval = setInterval(fetchAlerts, 30000) // Poll every 30 seconds
    return () => clearInterval(interval)
  }, [filter])

  const fetchAlerts = async () => {
    try {
      const response = await alertsAPI.getAll({
        status: filter === "all" ? undefined : filter,
        limit: 50,
        sortBy: "timestamp",
        sortOrder: "desc",
      })
      setAlerts(response.data.alerts || [])
    } catch (error) {
      console.error("Failed to fetch alerts:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAcknowledge = async (alertId) => {
    try {
      await alertsAPI.acknowledge(alertId)
      await fetchAlerts() // Refresh alerts
    } catch (error) {
      console.error("Failed to acknowledge alert:", error)
    }
  }

  const handleDismiss = async (alertId) => {
    if (user?.role !== "manager") {
      alert("Only managers can dismiss alerts")
      return
    }

    try {
      await alertsAPI.dismiss(alertId)
      await fetchAlerts() // Refresh alerts
    } catch (error) {
      console.error("Failed to dismiss alert:", error)
    }
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case "critical":
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case "warning":
        return <Clock className="h-5 w-5 text-yellow-500" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-500" />
    }
  }

  const getAlertBorderColor = (type) => {
    switch (type) {
      case "critical":
        return "border-l-red-500 bg-red-50"
      case "warning":
        return "border-l-yellow-500 bg-yellow-50"
      case "success":
        return "border-l-green-500 bg-green-50"
      default:
        return "border-l-gray-500 bg-gray-50"
    }
  }

  const formatTimeAgo = (timestamp) => {
    const now = new Date()
    const alertTime = new Date(timestamp)
    const diffInMinutes = Math.floor((now - alertTime) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Zap className="h-6 w-6 text-orange-500" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Real-Time Alerts</h2>
              <p className="text-sm text-gray-600">Stay informed about critical inventory events</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Alerts</option>
              <option value="unread">Unread</option>
              <option value="critical">Critical</option>
              <option value="warning">Warning</option>
            </select>

            <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
              {alerts.filter((a) => !a.isRead).length} unread
            </span>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="max-h-96 overflow-y-auto">
        {alerts.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 border-l-4 ${getAlertBorderColor(alert.type)} ${!alert.isRead ? "font-medium" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 truncate">{alert.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{alert.message}</p>

                      {/* Alert Actions */}
                      {alert.actions && alert.actions.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {alert.actions.slice(0, 2).map((action, index) => (
                            <button
                              key={index}
                              className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded hover:bg-blue-200"
                            >
                              {action}
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{formatTimeAgo(alert.timestamp)}</span>
                          {alert.confidence && <span>Confidence: {alert.confidence}%</span>}
                          {alert.productName && <span>Product: {alert.productName}</span>}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Alert Controls */}
                  <div className="flex items-center space-x-2 ml-4">
                    {!alert.isRead && (
                      <button
                        onClick={() => handleAcknowledge(alert.id)}
                        className="text-xs text-blue-600 hover:text-blue-800"
                      >
                        Mark as read
                      </button>
                    )}

                    {user?.role === "manager" && (
                      <button onClick={() => handleDismiss(alert.id)} className="p-1 text-gray-400 hover:text-gray-600">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">All Clear!</h3>
            <p className="text-gray-600">No alerts at the moment. Great job managing your inventory!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default RealTimeAlerts
