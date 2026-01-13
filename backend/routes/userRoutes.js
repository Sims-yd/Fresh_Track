// const express = require('express')
// const User = require('../models/User')
// const { protect, authorize, checkPermission } = require('../middleware/auth')
// const router = express.Router()

// // @route   GET /api/users
// // @desc    Get all users
// // @access  Private (Admin/Manager only)
// router.get('/', protect, authorize('admin', 'manager'), async (req, res) => {
//   try {
//     const { page = 1, limit = 20, role, storeId, search } = req.query

//     // Build filter
//     const filter = { isActive: true }
    
//     if (req.user.role === 'manager') {
//       filter.storeId = req.user.storeId
//     } else if (storeId) {
//       filter.storeId = storeId
//     }

//     if (role) filter.role = role
//     if (search) {
//       filter.$or = [
//         { name: { $regex: search, $options: 'i' } },
//         { email: { $regex: search, $options: 'i' } }
//       ]
//     }

//     const skip = (page - 1) * limit
//     const users = await User.find(filter)
//       .select('-password')
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(parseInt(limit))

//     const total = await User.countDocuments(filter)

//     res.json({
//       success: true,
//       data: {
//         users,
//         pagination: {
//           current: parseInt(page),
//           pages: Math.ceil(total / limit),
//           total,
//           limit: parseInt(limit)
//         }
//       }
//     })
//   } catch (error) {
//     console.error('Get users error:', error)
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//       error: error.message
//     })
//   }
// })

// // @route   PUT /api/users/:id
// // @desc    Update user
// // @access  Private (Admin/Manager only)
// router.put('/:id', protect, authorize('admin', 'manager'), async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id)

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: 'User not found'
//       })
//     }

//     // Managers can only update users in their store
//     if (req.user.role === 'manager' && user.storeId !== req.user.storeId) {
//       return res.status(403).json({
//         success: false,
//         message: 'Not authorized to update this user'
//       })
//     }

//     const updatedUser = await User.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     ).select('-password')

//     res.json({
//       success: true,
//       message: 'User updated successfully',
//       data: { user: updatedUser }
//     })
//   } catch (error) {
//     console.error('Update user error:', error)
//     res.status(500).json({
//       success: false,
//       message: 'Server error',
//       error: error.message
//     })
//   }
// })

// module.exports = router

const express = require("express")
const { auth, authorize } = require("../middleware/auth")
const { checkPermission, filterDataByRole } = require("../middleware/permissions")
const User = require("../models/User")

const router = express.Router()

// @route   GET /api/users
// @desc    Get all users
// @access  Private/Manager
router.get("/", auth, checkPermission("users", "read"), async (req, res) => {
  try {
    const users = await User.find().select("-password")
    const filteredUsers = filterDataByRole(users, req.user.role, "users", req)
    res.json(filteredUsers)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error" })
  }
})

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private/Manager
router.get("/:id", auth, checkPermission("users", "read"), async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password")
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }
    // Apply role-based filtering if necessary (though for single user, usually full access if allowed to read)
    res.json(user)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error" })
  }
})

// @route   PUT /api/users/:id
// @desc    Update user (e.g., role, active status)
// @access  Private/Manager
router.put("/:id", auth, checkPermission("users", "update"), async (req, res) => {
  const { username, email, role, isActive } = req.body
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    user.username = username || user.username
    user.email = email || user.email
    user.role = role || user.role
    user.isActive = typeof isActive === "boolean" ? isActive : user.isActive

    const updatedUser = await user.save()
    res.json({
      _id: updatedUser._id,
      username: updatedUser.username,
      email: updatedUser.email,
      role: updatedUser.role,
      isActive: updatedUser.isActive,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
