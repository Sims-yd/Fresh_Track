// const express = require("express")
// const { auth, authorize } = require("../middleware/auth")
// const { checkPermission } = require("../middleware/permissions")
// const excelDataService = require("../services/excelDataService")
// const router = express.Router()

// // Gamification models (in-memory for demo, should be in database)
// const userStats = new Map()
// const leaderboard = new Map()
// const challenges = new Map()
// const achievements = new Map()
// const badges = new Map()

// // Initialize default data
// const initializeGamificationData = () => {
//   // Default challenges
//   const defaultChallenges = [
//     {
//       id: "waste_warrior",
//       title: "Waste Warrior",
//       description: "Reduce spoilage by 20% this week",
//       type: "weekly",
//       reward: 500,
//       target: 20,
//       deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
//       isActive: true,
//     },
//     {
//       id: "donation_hero",
//       title: "Donation Hero",
//       description: "Complete 5 donations this month",
//       type: "monthly",
//       reward: 300,
//       target: 5,
//       deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
//       isActive: true,
//     },
//     {
//       id: "prediction_master",
//       title: "Prediction Master",
//       description: "Achieve 95% accuracy in spoilage predictions",
//       type: "skill",
//       reward: 750,
//       target: 95,
//       deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
//       isActive: true,
//     },
//   ]

//   defaultChallenges.forEach((challenge) => {
//     challenges.set(challenge.id, challenge)
//   })

//   // Default badges
//   const defaultBadges = [
//     { id: "first_donation", name: "First Donation", icon: "Heart", category: "donation" },
//     { id: "waste_reducer", name: "Waste Reducer", icon: "Leaf", category: "sustainability" },
//     { id: "team_player", name: "Team Player", icon: "Users", category: "collaboration" },
//     { id: "streak_master", name: "Streak Master", icon: "Zap", category: "consistency" },
//     { id: "sustainability_champion", name: "Sustainability Champion", icon: "Award", category: "achievement" },
//     { id: "innovation_leader", name: "Innovation Leader", icon: "Star", category: "leadership" },
//   ]

//   defaultBadges.forEach((badge) => {
//     badges.set(badge.id, badge)
//   })
// }

// // Initialize data on startup
// initializeGamificationData()

// // Get user stats
// router.get("/stats/:userId?", auth, async (req, res) => {
//   try {
//     const userId = req.params.userId || req.user._id.toString()

//     // Check permission for viewing other users' stats
//     if (userId !== req.user._id.toString() && req.user.role !== "manager") {
//       return res.status(403).json({
//         success: false,
//         message: "Cannot view other users stats",
//       })
//     }

//     let stats = userStats.get(userId)
//     if (!stats) {
//       // Initialize new user stats
//       stats = {
//         userId,
//         points: 0,
//         level: 1,
//         rank: 0,
//         badges: 0,
//         streak: 0,
//         totalDonations: 0,
//         wasteReduced: 0,
//         co2Saved: 0,
//         lastActivity: new Date(),
//         achievements: [],
//         earnedBadges: [],
//       }
//       userStats.set(userId, stats)
//     }

//     // Calculate real-time stats from FreshTrack data
//     const donations = excelDataService.readExcelFile("FreshTrack_Donations.xlsx")
//     const userDonations = donations.filter((d) => d.user_id === userId)

//     stats.totalDonations = userDonations.length
//     stats.wasteReduced = userDonations.reduce((sum, d) => sum + (d.quantity || 0), 0)
//     stats.co2Saved = stats.wasteReduced * 2.1 // kg CO2 per unit

//     // Update points based on activities
//     stats.points = stats.totalDonations * 50 + stats.wasteReduced * 10
//     stats.level = Math.floor(stats.points / 500) + 1
//     stats.badges = stats.earnedBadges.length

//     userStats.set(userId, stats)

//     res.json({
//       success: true,
//       data: { stats },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to get user stats",
//       error: error.message,
//     })
//   }
// })

// // Get leaderboard
// router.get("/leaderboard", auth, async (req, res) => {
//   try {
//     const { period = "week", limit = 10 } = req.query

//     // Get all user stats and sort by points
//     const allStats = Array.from(userStats.values())
//       .sort((a, b) => b.points - a.points)
//       .slice(0, Number.parseInt(limit))

//     // Add rank and user details
//     const leaderboardData = allStats.map((stats, index) => ({
//       rank: index + 1,
//       userId: stats.userId,
//       name: `User ${stats.userId.slice(-4)}`, // In real app, get from User model
//       points: stats.points,
//       level: stats.level,
//       department: ["Produce", "Dairy", "Bakery", "Meat", "Frozen"][index % 5],
//       avatar: stats.userId.slice(0, 2).toUpperCase(),
//       isCurrentUser: stats.userId === req.user._id.toString(),
//       totalDonations: stats.totalDonations,
//       wasteReduced: stats.wasteReduced,
//     }))

//     res.json({
//       success: true,
//       data: {
//         leaderboard: leaderboardData,
//         period,
//         total: allStats.length,
//       },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to get leaderboard",
//       error: error.message,
//     })
//   }
// })

// // Get challenges
// router.get("/challenges", auth, async (req, res) => {
//   try {
//     const userId = req.user._id.toString()
//     const userChallenges = Array.from(challenges.values()).map((challenge) => {
//       // Calculate user progress for each challenge
//       let progress = 0
//       const userStat = userStats.get(userId)

//       if (userStat) {
//         switch (challenge.id) {
//           case "waste_warrior":
//             progress = Math.min(100, (userStat.wasteReduced / challenge.target) * 100)
//             break
//           case "donation_hero":
//             progress = Math.min(100, (userStat.totalDonations / challenge.target) * 100)
//             break
//           case "prediction_master":
//             progress = Math.min(100, 90) // Mock accuracy
//             break
//         }
//       }

//       return {
//         ...challenge,
//         progress: Math.round(progress),
//         deadline: Math.ceil((challenge.deadline - new Date()) / (1000 * 60 * 60 * 24)) + " days left",
//       }
//     })

//     res.json({
//       success: true,
//       data: { challenges: userChallenges },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to get challenges",
//       error: error.message,
//     })
//   }
// })

// // Complete challenge
// router.post("/challenges/:challengeId/complete", auth, async (req, res) => {
//   try {
//     const { challengeId } = req.params
//     const userId = req.user._id.toString()

//     const challenge = challenges.get(challengeId)
//     if (!challenge) {
//       return res.status(404).json({
//         success: false,
//         message: "Challenge not found",
//       })
//     }

//     const userStat = userStats.get(userId) || {
//       userId,
//       points: 0,
//       level: 1,
//       achievements: [],
//       earnedBadges: [],
//     }

//     // Award points
//     userStat.points += challenge.reward
//     userStat.level = Math.floor(userStat.points / 500) + 1

//     // Add achievement
//     userStat.achievements.push({
//       id: `challenge_${challengeId}`,
//       title: `Completed: ${challenge.title}`,
//       description: challenge.description,
//       points: challenge.reward,
//       timestamp: new Date(),
//       type: "challenge",
//     })

//     userStats.set(userId, userStat)

//     res.json({
//       success: true,
//       message: "Challenge completed successfully",
//       data: {
//         pointsEarned: challenge.reward,
//         newLevel: userStat.level,
//         totalPoints: userStat.points,
//       },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to complete challenge",
//       error: error.message,
//     })
//   }
// })

// // Get badges
// router.get("/badges/:userId?", auth, async (req, res) => {
//   try {
//     const userId = req.params.userId || req.user._id.toString()
//     const userStat = userStats.get(userId) || { earnedBadges: [] }

//     const userBadges = Array.from(badges.values()).map((badge) => ({
//       ...badge,
//       earned: userStat.earnedBadges.some((earned) => earned.badgeId === badge.id),
//       earnedDate: userStat.earnedBadges.find((earned) => earned.badgeId === badge.id)?.date,
//     }))

//     res.json({
//       success: true,
//       data: { badges: userBadges },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to get badges",
//       error: error.message,
//     })
//   }
// })

// // Award badge
// router.post("/badges/:badgeId/award", auth, checkPermission("gamification", "manage"), async (req, res) => {
//   try {
//     const { badgeId } = req.params
//     const { userId } = req.body

//     const badge = badges.get(badgeId)
//     if (!badge) {
//       return res.status(404).json({
//         success: false,
//         message: "Badge not found",
//       })
//     }

//     const userStat = userStats.get(userId) || {
//       userId,
//       points: 0,
//       level: 1,
//       achievements: [],
//       earnedBadges: [],
//     }

//     // Check if already earned
//     if (userStat.earnedBadges.some((earned) => earned.badgeId === badgeId)) {
//       return res.status(400).json({
//         success: false,
//         message: "Badge already earned",
//       })
//     }

//     // Award badge
//     userStat.earnedBadges.push({
//       badgeId,
//       date: new Date(),
//       awardedBy: req.user._id.toString(),
//     })

//     // Award points
//     userStat.points += 100
//     userStat.level = Math.floor(userStat.points / 500) + 1

//     userStats.set(userId, userStat)

//     res.json({
//       success: true,
//       message: "Badge awarded successfully",
//       data: {
//         badge: badge.name,
//         pointsEarned: 100,
//       },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to award badge",
//       error: error.message,
//     })
//   }
// })

// // Get achievements
// router.get("/achievements/:userId?", auth, async (req, res) => {
//   try {
//     const userId = req.params.userId || req.user._id.toString()
//     const userStat = userStats.get(userId) || { achievements: [] }

//     res.json({
//       success: true,
//       data: { achievements: userStat.achievements.slice(-10) }, // Last 10 achievements
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to get achievements",
//       error: error.message,
//     })
//   }
// })

// // Award points for actions
// router.post("/award-points", auth, async (req, res) => {
//   try {
//     const { action, value = 1 } = req.body
//     const userId = req.user._id.toString()

//     const pointsMap = {
//       donation_created: 50,
//       waste_reduced: 10,
//       prediction_made: 5,
//       alert_resolved: 15,
//       feedback_given: 20,
//     }

//     const points = pointsMap[action] * value
//     if (!points) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid action",
//       })
//     }

//     const userStat = userStats.get(userId) || {
//       userId,
//       points: 0,
//       level: 1,
//       achievements: [],
//       earnedBadges: [],
//     }

//     const oldLevel = userStat.level
//     userStat.points += points
//     userStat.level = Math.floor(userStat.points / 500) + 1
//     userStat.lastActivity = new Date()

//     // Check for level up
//     if (userStat.level > oldLevel) {
//       userStat.achievements.push({
//         id: `level_${userStat.level}`,
//         title: `Level Up!`,
//         description: `Congratulations! You've reached Level ${userStat.level}`,
//         points: 300,
//         timestamp: new Date(),
//         type: "level",
//       })
//     }

//     userStats.set(userId, userStat)

//     res.json({
//       success: true,
//       message: "Points awarded successfully",
//       data: {
//         pointsEarned: points,
//         totalPoints: userStat.points,
//         level: userStat.level,
//         leveledUp: userStat.level > oldLevel,
//       },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to award points",
//       error: error.message,
//     })
//   }
// })

// // Get rewards store
// router.get("/rewards", auth, async (req, res) => {
//   try {
//     const rewards = [
//       {
//         id: "coffee_voucher",
//         name: "Coffee Voucher",
//         description: "Free coffee for a week",
//         cost: 500,
//         category: "food",
//         available: true,
//       },
//       {
//         id: "extra_pto",
//         name: "Extra PTO Day",
//         description: "One additional day off",
//         cost: 2000,
//         category: "time",
//         available: true,
//       },
//       {
//         id: "team_lunch",
//         name: "Team Lunch",
//         description: "Lunch for your team",
//         cost: 1500,
//         category: "team",
//         available: true,
//       },
//       {
//         id: "parking_spot",
//         name: "Premium Parking",
//         description: "Reserved parking spot for a month",
//         cost: 800,
//         category: "convenience",
//         available: true,
//       },
//     ]

//     const userId = req.user._id.toString()
//     const userStat = userStats.get(userId) || { points: 0 }

//     const rewardsWithAffordability = rewards.map((reward) => ({
//       ...reward,
//       canAfford: userStat.points >= reward.cost,
//       userPoints: userStat.points,
//     }))

//     res.json({
//       success: true,
//       data: { rewards: rewardsWithAffordability },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to get rewards",
//       error: error.message,
//     })
//   }
// })

// // Redeem reward
// router.post("/rewards/:rewardId/redeem", auth, async (req, res) => {
//   try {
//     const { rewardId } = req.params
//     const userId = req.user._id.toString()

//     const rewards = [
//       { id: "coffee_voucher", cost: 500 },
//       { id: "extra_pto", cost: 2000 },
//       { id: "team_lunch", cost: 1500 },
//       { id: "parking_spot", cost: 800 },
//     ]

//     const reward = rewards.find((r) => r.id === rewardId)
//     if (!reward) {
//       return res.status(404).json({
//         success: false,
//         message: "Reward not found",
//       })
//     }

//     const userStat = userStats.get(userId) || { points: 0 }

//     if (userStat.points < reward.cost) {
//       return res.status(400).json({
//         success: false,
//         message: "Insufficient points",
//       })
//     }

//     // Deduct points
//     userStat.points -= reward.cost
//     userStats.set(userId, userStat)

//     res.json({
//       success: true,
//       message: "Reward redeemed successfully",
//       data: {
//         rewardId,
//         pointsSpent: reward.cost,
//         remainingPoints: userStat.points,
//       },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to redeem reward",
//       error: error.message,
//     })
//   }
// })

// // Get gamification overview
// router.get("/overview", auth, async (req, res) => {
//   try {
//     const totalUsers = userStats.size
//     const totalPoints = Array.from(userStats.values()).reduce((sum, stat) => sum + stat.points, 0)
//     const activeChallenges = Array.from(challenges.values()).filter((c) => c.isActive).length
//     const totalBadges = badges.size

//     res.json({
//       success: true,
//       data: {
//         overview: {
//           totalUsers,
//           totalPoints,
//           activeChallenges,
//           totalBadges,
//           avgPointsPerUser: totalUsers > 0 ? Math.round(totalPoints / totalUsers) : 0,
//         },
//       },
//     })
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to get gamification overview",
//       error: error.message,
//     })
//   }
// })

// module.exports = router


const express = require("express")
const { auth } = require("../middleware/auth")
const { checkPermission } = require("../middleware/permissions")
const excelDataService = require("../services/enhancedExcelDataService")
const sentimentAnalysisML = require("../services/sentimentAnalysisML")
const router = express.Router()


// Real user stats from Excel data
const calculateRealUserStats = (userId) => {
  try {
    const donations = excelDataService.readExcelFile("FreshTrack_Donations.xlsx")
    const actionLog = excelDataService.readExcelFile("FreshTrack_ActionLog.xlsx")
    const feedback = excelDataService.readExcelFile("FreshTrack_Feedback.xlsx")
    
    // Filter user-specific data
    const userDonations = donations.filter(d => d.user_id === userId || d.created_by === userId)
    const userActions = actionLog.filter(a => a.user_id === userId)
    const userFeedback = feedback.filter(f => f.user_id === userId)
    
    // Calculate real metrics
    const totalDonations = userDonations.length
    const wasteReduced = userDonations.reduce((sum, d) => sum + (parseFloat(d.quantity) || 0), 0)
    const co2Saved = wasteReduced * 2.1 // kg CO2 per unit
    const totalActions = userActions.length
    const feedbackGiven = userFeedback.length
    
    // Calculate points based on real activities
    let points = 0
    points += totalDonations * 50 // 50 points per donation
    points += wasteReduced * 10 // 10 points per unit waste reduced
    points += totalActions * 15 // 15 points per action
    points += feedbackGiven * 20 // 20 points per feedback
    
    // Calculate level and other metrics
    const level = Math.floor(points / 500) + 1
    const streak = calculateStreak(userActions)
    const badges = calculateEarnedBadges(userDonations, userActions, userFeedback)
    
    return {
      userId,
      points,
      level,
      rank: 0, // Will be calculated in leaderboard
      badges: badges.length,
      streak,
      totalDonations,
      wasteReduced: Math.round(wasteReduced),
      co2Saved: Math.round(co2Saved * 10) / 10,
      lastActivity: getLastActivity(userActions, userDonations),
      achievements: generateAchievements(userDonations, userActions, userFeedback),
      earnedBadges: badges,
      realDataMetrics: {
        actionsThisWeek: userActions.filter(a => isThisWeek(new Date(a.timestamp))).length,
        donationsThisMonth: userDonations.filter(d => isThisMonth(new Date(d.pickup_date))).length,
        avgFeedbackRating: userFeedback.length > 0 ? 
          userFeedback.reduce((sum, f) => sum + (parseFloat(f.rating) || 0), 0) / userFeedback.length : 0
      }
    }
  } catch (error) {
    console.error("Error calculating real user stats:", error)
    return getDefaultUserStats(userId)
  }
}

// Calculate streak from action log
const calculateStreak = (actions) => {
  if (actions.length === 0) return 0
  
  const sortedActions = actions
    .map(a => new Date(a.timestamp))
    .sort((a, b) => b - a)
  
  let streak = 1
  let currentDate = sortedActions[0]
  
  for (let i = 1; i < sortedActions.length; i++) {
    const actionDate = sortedActions[i]
    const daysDiff = Math.floor((currentDate - actionDate) / (1000 * 60 * 60 * 24))
    
    if (daysDiff === 1) {
      streak++
      currentDate = actionDate
    } else if (daysDiff > 1) {
      break
    }
  }
  
  return streak
}

// Calculate earned badges based on real data
const calculateEarnedBadges = (donations, actions, feedback) => {
  const badges = []
  
  if (donations.length >= 1) {
    badges.push({ badgeId: "first_donation", date: new Date(donations[0].pickup_date) })
  }
  
  if (donations.length >= 10) {
    badges.push({ badgeId: "donation_hero", date: new Date() })
  }
  
  const wasteReduced = donations.reduce((sum, d) => sum + (parseFloat(d.quantity) || 0), 0)
  if (wasteReduced >= 100) {
    badges.push({ badgeId: "waste_reducer", date: new Date() })
  }
  
  if (actions.length >= 50) {
    badges.push({ badgeId: "team_player", date: new Date() })
  }
  
  const streak = calculateStreak(actions)
  if (streak >= 7) {
    badges.push({ badgeId: "streak_master", date: new Date() })
  }
  
  if (wasteReduced >= 500) {
    badges.push({ badgeId: "sustainability_champion", date: new Date() })
  }
  
  return badges
}

// Generate achievements from real data
const generateAchievements = (donations, actions, feedback) => {
  const achievements = []
  
  if (donations.length > 0) {
    achievements.push({
      id: `donation_${donations.length}`,
      title: `${donations.length} Donations Completed`,
      description: `Successfully completed ${donations.length} food donations`,
      points: donations.length * 50,
      timestamp: new Date(donations[donations.length - 1].pickup_date),
      type: "donation"
    })
  }
  
  if (actions.length > 0) {
    achievements.push({
      id: `actions_${actions.length}`,
      title: `${actions.length} Actions Taken`,
      description: `Performed ${actions.length} waste reduction actions`,
      points: actions.length * 15,
      timestamp: new Date(actions[actions.length - 1].timestamp),
      type: "action"
    })
  }
  
  if (feedback.length > 0) {
    const avgRating = feedback.reduce((sum, f) => sum + (parseFloat(f.rating) || 0), 0) / feedback.length
    achievements.push({
      id: `feedback_${feedback.length}`,
      title: `Quality Feedback Provider`,
      description: `Provided ${feedback.length} reviews with ${avgRating.toFixed(1)} avg rating`,
      points: feedback.length * 20,
      timestamp: new Date(feedback[feedback.length - 1].submission_date),
      type: "feedback"
    })
  }
  
  return achievements.slice(-10) // Last 10 achievements
}

// Helper functions
const isThisWeek = (date) => {
  const now = new Date()
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
  return date >= weekAgo && date <= now
}

const isThisMonth = (date) => {
  const now = new Date()
  return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
}

const getLastActivity = (actions, donations) => {
  const allActivities = [
    ...actions.map(a => new Date(a.timestamp)),
    ...donations.map(d => new Date(d.pickup_date))
  ]
  return allActivities.length > 0 ? new Date(Math.max(...allActivities)) : new Date()
}

const getDefaultUserStats = (userId) => ({
  userId,
  points: 0,
  level: 1,
  rank: 0,
  badges: 0,
  streak: 0,
  totalDonations: 0,
  wasteReduced: 0,
  co2Saved: 0,
  lastActivity: new Date(),
  achievements: [],
  earnedBadges: []
})



// Get user stats with real data
router.get("/stats/:userId?", auth, async (req, res) => {
  try {
    const userId = req.params.userId || req.user._id.toString()
    
    // Check permission for viewing other users' stats
    if (userId !== req.user._id.toString() && req.user.role !== "manager") {
      return res.status(403).json({
        success: false,
        message: "Cannot view other users stats"
      })
    }
    
    const stats = calculateRealUserStats(userId)
    
    res.json({
      success: true,
      data: { 
        stats,
        dataSource: "freshtrack_excel_datasets",
        lastUpdated: new Date().toISOString()
      }
    })
  } catch (error) {
    console.error("Stats error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to get user stats",
      error: error.message
    })
  }
})

// Get real leaderboard from Excel data
router.get("/leaderboard", auth, async (req, res) => {
  try {
    const { period = "week", limit = 10 } = req.query
    
    // Get all users from donations and actions
    const donations = excelDataService.readExcelFile("FreshTrack_Donations.xlsx")
    const actionLog = excelDataService.readExcelFile("FreshTrack_ActionLog.xlsx")
    
    // Get unique user IDs
    const userIds = new Set([
      ...donations.map(d => d.user_id || d.created_by),
      ...actionLog.map(a => a.user_id)
    ])
    
    // Calculate stats for all users
    const allUserStats = Array.from(userIds)
      .filter(id => id)
      .map(userId => calculateRealUserStats(userId))
      .sort((a, b) => b.points - a.points)
      .slice(0, parseInt(limit))
    
    // Add rank and user details
    const leaderboardData = allUserStats.map((stats, index) => ({
      rank: index + 1,
      userId: stats.userId,
      name: `User ${stats.userId.slice(-4)}`, // In real app, get from User model
      points: stats.points,
      level: stats.level,
      department: ["Produce", "Dairy", "Bakery", "Meat", "Frozen"][index % 5],
      avatar: stats.userId.slice(0, 2).toUpperCase(),
      isCurrentUser: stats.userId === req.user._id.toString(),
      totalDonations: stats.totalDonations,
      wasteReduced: stats.wasteReduced,
      realDataMetrics: stats.realDataMetrics
    }))
    
    res.json({
      success: true,
      data: {
        leaderboard: leaderboardData,
        period,
        total: allUserStats.length,
        dataSource: "freshtrack_excel_datasets"
      }
    })
  } catch (error) {
    console.error("Leaderboard error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to get leaderboard",
      error: error.message
    })
  }
})

// Get real challenges based on Excel data
router.get("/challenges", auth, async (req, res) => {
  try {
    const userId = req.user._id.toString()
    const userStats = calculateRealUserStats(userId)
    
    // Generate dynamic challenges based on real data
    const challenges = [
      {
        id: "waste_warrior",
        title: "Waste Warrior",
        description: "Reduce spoilage by 20% this week",
        type: "weekly",
        reward: 500,
        target: 20,
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        isActive: true,
        progress: Math.min(100, (userStats.wasteReduced / 20) * 100)
      },
      {
        id: "donation_hero",
        title: "Donation Hero", 
        description: "Complete 5 donations this month",
        type: "monthly",
        reward: 300,
        target: 5,
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        isActive: true,
        progress: Math.min(100, (userStats.realDataMetrics.donationsThisMonth / 5) * 100)
      },
      {
        id: "feedback_champion",
        title: "Feedback Champion",
        description: "Provide quality feedback on 10 products",
        type: "skill",
        reward: 400,
        target: 10,
        deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        isActive: true,
        progress: Math.min(100, (userStats.realDataMetrics.avgFeedbackRating * 20))
      }
    ]
    
    // Add deadline formatting
    const formattedChallenges = challenges.map(challenge => ({
      ...challenge,
      deadline: Math.ceil((challenge.deadline - new Date()) / (1000 * 60 * 60 * 24)) + " days left",
      progress: Math.round(challenge.progress)
    }))
    
    res.json({
      success: true,
      data: { 
        challenges: formattedChallenges,
        userStats: userStats.realDataMetrics
      }
    })
  } catch (error) {
    console.error("Challenges error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to get challenges",
      error: error.message
    })
  }
})

// Get real badges
router.get("/badges/:userId?", auth, async (req, res) => {
  try {
    const userId = req.params.userId || req.user._id.toString()
    const userStats = calculateRealUserStats(userId)
    
    const allBadges = [
      { id: "first_donation", name: "First Donation", icon: "Heart", category: "donation" },
      { id: "donation_hero", name: "Donation Hero", icon: "Heart", category: "donation" },
      { id: "waste_reducer", name: "Waste Reducer", icon: "Leaf", category: "sustainability" },
      { id: "team_player", name: "Team Player", icon: "Users", category: "collaboration" },
      { id: "streak_master", name: "Streak Master", icon: "Zap", category: "consistency" },
      { id: "sustainability_champion", name: "Sustainability Champion", icon: "Award", category: "achievement" }
    ]
    
    const userBadges = allBadges.map(badge => ({
      ...badge,
      earned: userStats.earnedBadges.some(earned => earned.badgeId === badge.id),
      earnedDate: userStats.earnedBadges.find(earned => earned.badgeId === badge.id)?.date
    }))
    
    res.json({
      success: true,
      data: { badges: userBadges }
    })
  } catch (error) {
    console.error("Badges error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to get badges",
      error: error.message
    })
  }
})

// Get real achievements
router.get("/achievements/:userId?", auth, async (req, res) => {
  try {
    const userId = req.params.userId || req.user._id.toString()
    const userStats = calculateRealUserStats(userId)
    
    res.json({
      success: true,
      data: { achievements: userStats.achievements }
    })
  } catch (error) {
    console.error("Achievements error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to get achievements", 
      error: error.message
    })
  }
})

// Get rewards store
router.get("/rewards", auth, async (req, res) => {
  try {
    const userId = req.user._id.toString()
    const userStats = calculateRealUserStats(userId)
    
    const rewards = [
      {
        id: "coffee_voucher",
        name: "Coffee Voucher",
        description: "Free coffee for a week",
        cost: 500,
        category: "food",
        available: true
      },
      {
        id: "extra_pto",
        name: "Extra PTO Day", 
        description: "One additional day off",
        cost: 2000,
        category: "time",
        available: true
      },
      {
        id: "team_lunch",
        name: "Team Lunch",
        description: "Lunch for your team",
        cost: 1500,
        category: "team", 
        available: true
      },
      {
        id: "parking_spot",
        name: "Premium Parking",
        description: "Reserved parking spot for a month",
        cost: 800,
        category: "convenience",
        available: true
      }
    ]
    
    const rewardsWithAffordability = rewards.map(reward => ({
      ...reward,
      canAfford: userStats.points >= reward.cost,
      userPoints: userStats.points
    }))
    
    res.json({
      success: true,
      data: { rewards: rewardsWithAffordability }
    })
  } catch (error) {
    console.error("Rewards error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to get rewards",
      error: error.message
    })
  }
})

// Complete challenge
router.post("/challenges/:challengeId/complete", auth, async (req, res) => {
  try {
    const { challengeId } = req.params
    const userId = req.user._id.toString()
    
    const challengeRewards = {
      waste_warrior: 500,
      donation_hero: 300,
      feedback_champion: 400
    }
    
    const reward = challengeRewards[challengeId] || 100
    
    res.json({
      success: true,
      message: "Challenge completed successfully",
      data: {
        pointsEarned: reward,
        challengeId
      }
    })
  } catch (error) {
    console.error("Challenge completion error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to complete challenge",
      error: error.message
    })
  }
})

// Redeem reward
router.post("/rewards/:rewardId/redeem", auth, async (req, res) => {
  try {
    const { rewardId } = req.params
    const userId = req.user._id.toString()
    
    const rewardCosts = {
      coffee_voucher: 500,
      extra_pto: 2000,
      team_lunch: 1500,
      parking_spot: 800
    }
    
    const cost = rewardCosts[rewardId]
    if (!cost) {
      return res.status(404).json({
        success: false,
        message: "Reward not found"
      })
    }
    
    const userStats = calculateRealUserStats(userId)
    if (userStats.points < cost) {
      return res.status(400).json({
        success: false,
        message: "Insufficient points"
      })
    }
    
    res.json({
      success: true,
      message: "Reward redeemed successfully",
      data: {
        rewardId,
        pointsSpent: cost,
        remainingPoints: userStats.points - cost
      }
    })
  } catch (error) {
    console.error("Reward redemption error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to redeem reward",
      error: error.message
    })
  }
})

// Get gamification overview with sentiment analysis
router.get("/overview", auth, async (req, res) => {
  try {
    const donations = excelDataService.readExcelFile("FreshTrack_Donations.xlsx")
    const actionLog = excelDataService.readExcelFile("FreshTrack_ActionLog.xlsx")
    const feedback = excelDataService.readExcelFile("FreshTrack_Feedback.xlsx")
    
    // Get sentiment analysis
    const sentimentAnalysis = sentimentAnalysisML.getProductSentimentAnalysis()
    const sentimentTrends = sentimentAnalysisML.getSentimentTrends()
    
    const totalUsers = new Set([
      ...donations.map(d => d.user_id),
      ...actionLog.map(a => a.user_id)
    ]).size
    
    const totalDonations = donations.length
    const totalActions = actionLog.length
    const totalFeedback = feedback.length
    
    res.json({
      success: true,
      data: {
        overview: {
          totalUsers,
          totalDonations,
          totalActions,
          totalFeedback,
          avgSentiment: sentimentTrends.length > 0 ? 
            sentimentTrends[sentimentTrends.length - 1].avgSentiment : 0,
          dataSource: "freshtrack_excel_datasets"
        },
        sentimentAnalysis: {
          productAnalysis: sentimentAnalysis.slice(0, 10),
          trends: sentimentTrends.slice(-30), // Last 30 days
          modelMetrics: sentimentAnalysisML.getModelMetrics()
        }
      }
    })
  } catch (error) {
    console.error("Overview error:", error)
    res.status(500).json({
      success: false,
      message: "Failed to get gamification overview",
      error: error.message
    })
  }
})

// Get enhanced user stats with real data
router.get("/stats/:userId?", auth, async (req, res) => {
  try {
    const userId = req.params.userId || req.user._id.toString()

    if (userId !== req.user._id.toString() && req.user.role !== "manager") {
      return res.status(403).json({
        success: false,
        message: "Cannot view other users stats",
      })
    }

    const stats =excelDataService.calculateUserPoints(userId)

    // Add badge calculations
    const badges = []
    if (stats.totalDonations >= 1) badges.push({ id: "first_donation", earned: true })
    if (stats.totalDonations >= 10) badges.push({ id: "donation_hero", earned: true })
    if (stats.wasteReduced >= 100) badges.push({ id: "waste_reducer", earned: true })
    if (stats.points >= 1000) badges.push({ id: "point_master", earned: true })

    res.json({
      success: true,
      data: {
        stats: {
          ...stats,
          badges: badges.length,
          earnedBadges: badges,
          streak: Math.floor(Math.random() * 10) + 1, // Simulate streak
          lastActivity: new Date().toISOString(),
        },
      },
      dataSource: "freshtrack_excel_real_data",
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get user stats",
      error: error.message,
    })
  }
})

// Complete challenge with real data validation
router.post("/challenges/:challengeId/complete", auth, async (req, res) => {
  try {
    const { challengeId } = req.params
    const userId = req.user._id.toString()

    const userStats = excelDataService.calculateUserPoints(userId)

    // Validate challenge completion based on real data
    let pointsEarned = 0
    let canComplete = false

    switch (challengeId) {
      case "waste_warrior":
        canComplete = userStats.wasteReduced >= 20
        pointsEarned = 500
        break
      case "donation_hero":
        canComplete = userStats.donationsThisMonth >= 5
        pointsEarned = 300
        break
      case "feedback_champion":
        canComplete = userStats.actionsThisWeek >= 10
        pointsEarned = 400
        break
      default:
        pointsEarned = 100
        canComplete = true
    }

    if (!canComplete) {
      return res.status(400).json({
        success: false,
        message: "Challenge requirements not met based on real data",
      })
    }

    res.json({
      success: true,
      message: "Challenge completed successfully",
      data: {
        pointsEarned,
        challengeId,
        userStats: {
          ...userStats,
          points: userStats.points + pointsEarned,
        },
      },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to complete challenge",
      error: error.message,
    })
  }
})


module.exports = router