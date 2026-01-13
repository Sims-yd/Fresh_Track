const express = require("express")
const { auth } = require("../middleware/auth")
const excelDataService = require("../services/enhancedExcelDataService")
const FreshTrackPredictor = require("../ml/freshtrack_predictor")

const router = express.Router()
const predictor = new FreshTrackPredictor()

// Get all products from Excel data
router.get("/", auth, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      status,
      sortBy = "predictions.spoilageRisk",
      sortOrder = "desc",
      search,
    } = req.query

    // Get enriched data from Excel files
    let products = excelDataService.getEnrichedInventoryData()

    // Apply filters
    if (category) {
      products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase())
    }

    if (status) {
      products = products.filter((p) => p.status === status)
    }

    if (search) {
      const searchLower = search.toLowerCase()
      products = products.filter(
        (p) =>
          p.product_id.toLowerCase().includes(searchLower) ||
          p.batch_id.toLowerCase().includes(searchLower) ||
          p.category.toLowerCase().includes(searchLower),
      )
    }

    // Sort products
    products.sort((a, b) => {
      let aVal = a
      let bVal = b

      // Navigate nested properties
      const sortPath = sortBy.split(".")
      for (const key of sortPath) {
        aVal = aVal?.[key]
        bVal = bVal?.[key]
      }

      if (sortOrder === "desc") {
        return (bVal || 0) - (aVal || 0)
      } else {
        return (aVal || 0) - (bVal || 0)
      }
    })

    // Pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + Number.parseInt(limit)
    const paginatedProducts = products.slice(startIndex, endIndex)

    // Transform to match frontend expectations
    const transformedProducts = paginatedProducts.map((product) => ({
      _id: product.product_id,
      name: `${product.category} Product ${product.product_id}`,
      category: product.category,
      batch: product.batch_id,
      quantity: product.current_stock,
      unit: "units",
      price: {
        current: 5.99, // Default price
        original: 5.99,
        discountPercentage: 0,
      },
      dates: {
        received: product.arrival_date,
        manufactured: product.arrival_date,
        expiry: product.expiry_date,
      },
      storage: {
        temperature: product.environment.temperature,
        humidity: product.environment.humidity,
        location: `Store ${product.store_id}`,
      },
      supplier: {
        name: `Supplier for ${product.category}`,
      },
      predictions: product.predictions,
      feedback: product.feedback,
      status: product.status,
      isActive: true,
      storeId: product.store_id,
      createdAt: product.arrival_date,
    }))

    res.json({
      success: true,
      data: {
        products: transformedProducts,
        pagination: {
          current: Number.parseInt(page),
          pages: Math.ceil(products.length / limit),
          total: products.length,
        },
      },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products from Excel data",
      error: error.message,
    })
  }
})



router.get("/:id", auth, async (req, res) => {
  try {
    const product = excelDataService.getProductById(req.params.id)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found in Excel data",
      })
    }

    res.json({
      success: true,
      data: { product },
      dataSource: "freshtrack_excel_real_data",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch product",
      error: error.message,
    })
  }
})

// Apply discount with real data tracking
router.post("/:id/discount", auth, async (req, res) => {
  try {
    const { percentage } = req.body
    const product = excelDataService.getProductById(req.params.id)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      })
    }

    // Calculate new price
    const newPrice = product.price.original * (1 - percentage / 100)

    // In real implementation, you would update the Excel file or database
    // For now, we'll simulate the response with points calculation
    const userStats = enhancedExcelDataService.calculateUserPoints(req.user._id.toString())

    res.json({
      success: true,
      message: `Applied ${percentage}% discount successfully`,
      data: {
        discountApplied: percentage,
        newPrice: newPrice.toFixed(2),
        originalPrice: product.price.original,
        pointsEarned: 15, // Points for applying discount
        userStats: userStats,
      },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to apply discount",
      error: error.message,
    })
  }
})

// Get single product by ID
// router.get("/:id", auth, async (req, res) => {
//   try {
//     const products = excelDataService.getEnrichedInventoryData()
//     const product = products.find((p) => p.product_id === req.params.id)

//     if (!product) {
//       return res.status(404).json({
//         success: false,
//         message: "Product not found in Excel data",
//       })
//     }

//     // Transform to match frontend expectations
//     const transformedProduct = {
//       _id: product.product_id,
//       name: `${product.category} Product ${product.product_id}`,
//       category: product.category,
//       batch: product.batch_id,
//       quantity: product.current_stock,
//       unit: "units",
//       price: {
//         current: 5.99,
//         original: 5.99,
//         discountPercentage: 0,
//       },
//       dates: {
//         received: product.arrival_date,
//         manufactured: product.arrival_date,
//         expiry: product.expiry_date,
//       },
//       storage: {
//         temperature: product.environment.temperature,
//         humidity: product.environment.humidity,
//         location: `Store ${product.store_id}`,
//       },
//       supplier: {
//         name: `Supplier for ${product.category}`,
//       },
//       predictions: product.predictions,
//       feedback: product.feedback,
//       status: product.status,
//       isActive: true,
//       storeId: product.store_id,
//     }

//     res.json({
//       success: true,
//       data: { product: transformedProduct },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch product",
//       error: error.message,
//     })
//   }
// })

// Apply discount to product
// router.post("/:id/discount", auth, async (req, res) => {
//   try {
//     const { percentage } = req.body

//     // In a real implementation, you would update the Excel file or database
//     // For now, we'll simulate the response

//     res.json({
//       success: true,
//       message: `Applied ${percentage}% discount successfully`,
//       data: {
//         discountApplied: percentage,
//         newPrice: (5.99 * (1 - percentage / 100)).toFixed(2),
//       },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to apply discount",
//       error: error.message,
//     })
//   }
// })

// Get product statistics
router.get("/stats/overview", auth, async (req, res) => {
  try {
    const products = excelDataService.getEnrichedInventoryData()

    const stats = {
      total: products.length,
      critical: products.filter((p) => p.predictions.spoilageRisk >= 85).length,
      warning: products.filter((p) => p.predictions.spoilageRisk >= 70 && p.predictions.spoilageRisk < 85).length,
      caution: products.filter((p) => p.predictions.spoilageRisk >= 50 && p.predictions.spoilageRisk < 70).length,
      fresh: products.filter((p) => p.predictions.spoilageRisk < 50).length,
      categories: [...new Set(products.map((p) => p.category))],
      avgSpoilageRisk: Math.round(products.reduce((sum, p) => sum + p.predictions.spoilageRisk, 0) / products.length),
      totalValue: Math.round(products.reduce((sum, p) => sum + p.totalValue, 0)),
    }

    res.json({
      success: true,
      data: stats,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get product statistics",
      error: error.message,
    })
  }
})

// Create new product (for sample product creation)
router.post("/", auth, async (req, res) => {
  try {
    const productData = req.body

    // Generate a unique product ID
    const productId = `P${Date.now()}`

    // Create a mock product entry (in real app, this would be saved to database/Excel)
    const newProduct = {
      _id: productId,
      product_id: productId,
      name: productData.name || "Sample Product",
      category: productData.category || "dairy",
      batch: productData.batch || `BATCH-${Date.now()}`,
      quantity: productData.quantity || 10,
      unit: productData.unit || "units",
      price: productData.price || {
        current: 5.99,
        original: 5.99,
        discountPercentage: 0,
      },
      dates: {
        received: productData.dates?.received || new Date().toISOString(),
        manufactured: productData.dates?.manufactured || new Date().toISOString(),
        expiry: productData.dates?.expiry || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      },
      storage: productData.storage || {
        temperature: 4,
        humidity: 65,
        location: "Main Storage",
      },
      supplier: productData.supplier || {
        name: "Sample Supplier",
        contact: "+1-555-0123",
      },
      predictions: {
        spoilageRisk: Math.floor(Math.random() * 100),
        daysToExpiry: Math.ceil(
          (new Date(productData.dates?.expiry || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)) - new Date()) /
            (1000 * 60 * 60 * 24),
        ),
        urgencyLevel: "LOW",
        lastPredicted: new Date().toISOString(),
        confidence: 85,
      },
      feedback: {
        avgRating: 4.2,
        freshnessScore: 0.8,
        reviewCount: 5,
      },
      status: "fresh",
      isActive: true,
      storeId: req.user?.storeId || "store_1",
      createdAt: new Date().toISOString(),
    }

    // In a real implementation, you would save this to database/Excel file
    console.log("Sample product created:", newProduct)

    res.status(201).json({
      success: true,
      message: "Sample product created successfully",
      data: { product: newProduct },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create sample product",
      error: error.message,
    })
  }
})

module.exports = router
