const enhancedExcelDataService = require("./enhancedExcelDataService")

class MLSuggestionsService {
  constructor() {
    this.suggestionTypes = [
      "discount_recommendation",
      "donation_opportunity",
      "inventory_optimization",
      "environmental_adjustment",
    ]
  }

  // Generate ML-powered suggestions based on real data
  generateSuggestions() {
    try {
      const inventory = enhancedExcelDataService.readExcelFile("FreshTrack_Inventory.xlsx")
      const actionLog = enhancedExcelDataService.readExcelFile("FreshTrack_ActionLog.xlsx")
      const environment = enhancedExcelDataService.readExcelFile("FreshTrack_Environment.xlsx")

      const suggestions = []

      // Analyze inventory for discount opportunities
      inventory.forEach((product) => {
        const daysToExpiry = Math.ceil((new Date(product.expiry_date) - new Date()) / (1000 * 60 * 60 * 24))

        if (daysToExpiry <= 3 && daysToExpiry > 0) {
          const discountActions = actionLog.filter(
            (a) => a.batch_id === product.batch_id && a.action_type === "discount",
          )

          if (discountActions.length === 0) {
            suggestions.push({
              id: `discount_${product.product_id}`,
              type: "discount_recommendation",
              title: `Apply discount to ${product.category} product`,
              description: `Product ${product.product_id} expires in ${daysToExpiry} days. Apply 25-40% discount to move inventory.`,
              priority: daysToExpiry <= 1 ? "high" : "medium",
              confidence: 92,
              expectedImpact: {
                revenueRecovery: `$${(product.current_stock * product.price * 0.7).toFixed(2)}`,
                wasteReduction: `${product.current_stock} units`,
              },
              actions: ["Apply 25% discount", "Apply 40% discount", "Schedule donation"],
              productId: product.product_id,
            })
          }
        }
      })

      // Analyze for donation opportunities
      inventory.forEach((product) => {
        const daysToExpiry = Math.ceil((new Date(product.expiry_date) - new Date()) / (1000 * 60 * 60 * 24))

        if (daysToExpiry <= 2 && product.current_stock > 50) {
          suggestions.push({
            id: `donation_${product.product_id}`,
            type: "donation_opportunity",
            title: `High-impact donation opportunity`,
            description: `${product.current_stock} units of ${product.category} can feed ${Math.floor(product.current_stock * 2.5)} people.`,
            priority: "high",
            confidence: 95,
            expectedImpact: {
              mealsProvided: Math.floor(product.current_stock * 2.5),
              co2Saved: `${(product.current_stock * 2.1).toFixed(1)} kg`,
              taxBenefit: `$${(product.current_stock * product.price * 0.18).toFixed(2)}`,
            },
            actions: ["Find NGO partner", "Schedule pickup", "Generate tax receipt"],
            productId: product.product_id,
          })
        }
      })

      // Environmental optimization suggestions
      environment.forEach((env) => {
        if (env.avg_temp_C > 8) {
          suggestions.push({
            id: `env_temp_${env.store_id}`,
            type: "environmental_adjustment",
            title: `Temperature alert in store ${env.store_id}`,
            description: `Current temperature ${env.avg_temp_C}°C is above optimal. Reduce to 6°C to extend product life by 2-3 days.`,
            priority: "medium",
            confidence: 88,
            expectedImpact: {
              shelfLifeExtension: "2-3 days",
              spoilageReduction: "15-20%",
              energyCost: "Minimal increase",
            },
            actions: ["Adjust thermostat", "Check refrigeration system", "Monitor for 24h"],
            storeId: env.store_id,
          })
        }
      })

      // Inventory optimization based on patterns
      const categoryAnalysis = this.analyzeCategoryPatterns(inventory, actionLog)
      Object.entries(categoryAnalysis).forEach(([category, analysis]) => {
        if (analysis.wasteRate > 0.3) {
          suggestions.push({
            id: `inventory_${category}`,
            type: "inventory_optimization",
            title: `Optimize ${category} inventory levels`,
            description: `${category} category shows ${Math.round(analysis.wasteRate * 100)}% waste rate. Consider reducing order quantities by 20%.`,
            priority: "medium",
            confidence: 85,
            expectedImpact: {
              wasteReduction: `${Math.round(analysis.wasteRate * 20)}%`,
              costSavings: `$${(analysis.totalValue * 0.2).toFixed(2)}/month`,
            },
            actions: ["Reduce next order", "Implement dynamic pricing", "Partner with more NGOs"],
            category: category,
          })
        }
      })

      return suggestions.sort((a, b) => {
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      })
    } catch (error) {
      console.error("Error generating ML suggestions:", error)
      return []
    }
  }

  analyzeCategoryPatterns(inventory, actionLog) {
    const categoryStats = {}

    inventory.forEach((product) => {
      const category = product.category
      if (!categoryStats[category]) {
        categoryStats[category] = {
          totalProducts: 0,
          totalValue: 0,
          expiredProducts: 0,
          discountedProducts: 0,
        }
      }

      categoryStats[category].totalProducts++
      categoryStats[category].totalValue += product.current_stock * product.price

      const daysToExpiry = Math.ceil((new Date(product.expiry_date) - new Date()) / (1000 * 60 * 60 * 24))
      if (daysToExpiry < 0) {
        categoryStats[category].expiredProducts++
      }

      const hasDiscount = actionLog.some((a) => a.batch_id === product.batch_id && a.action_type === "discount")
      if (hasDiscount) {
        categoryStats[category].discountedProducts++
      }
    })

    // Calculate waste rates
    Object.keys(categoryStats).forEach((category) => {
      const stats = categoryStats[category]
      stats.wasteRate = stats.expiredProducts / stats.totalProducts
      stats.discountRate = stats.discountedProducts / stats.totalProducts
    })

    return categoryStats
  }

  // Get personalized suggestions for a user
  getPersonalizedSuggestions(userId) {
    const userStats = enhancedExcelDataService.calculateUserPoints(userId)
    const allSuggestions = this.generateSuggestions()

    // Filter and prioritize based on user behavior
    let personalizedSuggestions = allSuggestions

    // If user is active in donations, prioritize donation opportunities
    if (userStats.totalDonations > 5) {
      personalizedSuggestions = allSuggestions.filter((s) => s.type === "donation_opportunity" || s.priority === "high")
    }

    // If user frequently applies discounts, show discount opportunities
    if (userStats.actionsThisWeek > 3) {
      personalizedSuggestions = allSuggestions.filter(
        (s) => s.type === "discount_recommendation" || s.type === "inventory_optimization",
      )
    }

    return personalizedSuggestions.slice(0, 5) // Top 5 suggestions
  }
}

module.exports = new MLSuggestionsService()
