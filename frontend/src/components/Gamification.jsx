
// "use client"
// import { useState, useEffect } from "react"
// import { Trophy, Star, TrendingUp, Users, Award, Zap, Heart, Leaf, Crown, Medal, Gift, Target, Brain, BarChart3 } from 'lucide-react'

// const Gamification = () => {
//   const [userStats, setUserStats] = useState({
//     points: 0,
//     level: 1,
//     rank: 0,
//     badges: 0,
//     streak: 0,
//     totalDonations: 0,
//     wasteReduced: 0,
//     co2Saved: 0,
//     realDataMetrics: {}
//   })
//   const [leaderboard, setLeaderboard] = useState([])
//   const [challenges, setChallenges] = useState([])
//   const [badges, setBadges] = useState([])
//   const [achievements, setAchievements] = useState([])
//   const [rewards, setRewards] = useState([])
//   const [sentimentData, setSentimentData] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")

//   useEffect(() => {
//     fetchGamificationData()
//   }, [])

//   const fetchGamificationData = async () => {
//     try {
//       setLoading(true)
//       setError("")

//       const token = localStorage.getItem("token")
//       if (!token) {
//         throw new Error("No authentication token found")
//       }

//       const headers = { 
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "application/json"
//       }

//       // Fetch all gamification data with proper error handling
//       const responses = await Promise.allSettled([
//         fetch("/api/gamification/stats", { headers }),
//         fetch("/api/gamification/leaderboard", { headers }),
//         fetch("/api/gamification/challenges", { headers }),
//         fetch("/api/gamification/badges", { headers }),
//         fetch("/api/gamification/achievements", { headers }),
//         fetch("/api/gamification/rewards", { headers }),
//         fetch("/api/gamification/overview", { headers })
//       ])

//       // Process responses
//       const [
//         statsResponse,
//         leaderboardResponse,
//         challengesResponse,
//         badgesResponse,
//         achievementsResponse,
//         rewardsResponse,
//         overviewResponse
//       ] = responses

//       // Handle stats
//       if (statsResponse.status === "fulfilled" && statsResponse.value.ok) {
//         const statsData = await statsResponse.value.json()
//         if (statsData.success) {
//           setUserStats(statsData.data.stats)
//         }
//       }

//       // Handle leaderboard
//       if (leaderboardResponse.status === "fulfilled" && leaderboardResponse.value.ok) {
//         const leaderboardData = await leaderboardResponse.value.json()
//         if (leaderboardData.success) {
//           setLeaderboard(leaderboardData.data.leaderboard)
//         }
//       }

//       // Handle challenges
//       if (challengesResponse.status === "fulfilled" && challengesResponse.value.ok) {
//         const challengesData = await challengesResponse.value.json()
//         if (challengesData.success) {
//           setChallenges(challengesData.data.challenges)
//         }
//       }

//       // Handle badges
//       if (badgesResponse.status === "fulfilled" && badgesResponse.value.ok) {
//         const badgesData = await badgesResponse.value.json()
//         if (badgesData.success) {
//           setBadges(badgesData.data.badges)
//         }
//       }

//       // Handle achievements
//       if (achievementsResponse.status === "fulfilled" && achievementsResponse.value.ok) {
//         const achievementsData = await achievementsResponse.value.json()
//         if (achievementsData.success) {
//           setAchievements(achievementsData.data.achievements)
//         }
//       }

//       // Handle rewards
//       if (rewardsResponse.status === "fulfilled" && rewardsResponse.value.ok) {
//         const rewardsData = await rewardsResponse.value.json()
//         if (rewardsData.success) {
//           setRewards(rewardsData.data.rewards)
//         }
//       }

//       // Handle overview with sentiment data
//       if (overviewResponse.status === "fulfilled" && overviewResponse.value.ok) {
//         const overviewData = await overviewResponse.value.json()
//         if (overviewData.success) {
//           setSentimentData(overviewData.data.sentimentAnalysis)
//         }
//       }

//     } catch (err) {
//       setError(`Failed to load gamification data: ${err.message}`)
//       console.error("Gamification fetch error:", err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const completeChallenge = async (challengeId) => {
//     try {
//       const response = await fetch(`/api/gamification/challenges/${challengeId}/complete`, {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//           "Content-Type": "application/json",
//         },
//       })

//       const data = await response.json()
//       if (data.success) {
//         alert(`Challenge completed! You earned ${data.data.pointsEarned} points!`)
//         await fetchGamificationData() // Refresh data
//       } else {
//         alert(data.message || "Failed to complete challenge")
//       }
//     } catch (err) {
//       console.error("Challenge completion error:", err)
//       alert("Failed to complete challenge")
//     }
//   }

//   const redeemReward = async (rewardId) => {
//     try {
//       const response = await fetch(`/api/gamification/rewards/${rewardId}/redeem`, {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//           "Content-Type": "application/json",
//         },
//       })

//       const data = await response.json()
//       if (data.success) {
//         alert(`Reward redeemed! You spent ${data.data.pointsSpent} points.`)
//         await fetchGamificationData() // Refresh data
//       } else {
//         alert(data.message || "Failed to redeem reward")
//       }
//     } catch (err) {
//       console.error("Reward redemption error:", err)
//       alert("Failed to redeem reward")
//     }
//   }

//   const getProgressColor = (progress) => {
//     if (progress >= 80) return "bg-green-500"
//     if (progress >= 60) return "bg-yellow-500"
//     return "bg-blue-500"
//   }

//   const getRankIcon = (rank) => {
//     switch (rank) {
//       case 1:
//         return <Crown className="h-6 w-6 text-yellow-500" />
//       case 2:
//         return <Medal className="h-6 w-6 text-gray-400" />
//       case 3:
//         return <Medal className="h-6 w-6 text-amber-600" />
//       default:
//         return <Trophy className="h-6 w-6 text-gray-400" />
//     }
//   }

//   const getBadgeIcon = (iconName) => {
//     const icons = {
//       Heart: Heart,
//       Leaf: Leaf,
//       Users: Users,
//       Zap: Zap,
//       Award: Award,
//       Star: Star,
//     }
//     const IconComponent = icons[iconName] || Award
//     return <IconComponent className="h-8 w-8" />
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading real FreshTrack gamification data...</p>
//           <p className="mt-2 text-sm text-gray-500">Analyzing Excel datasets and sentiment data...</p>
//         </div>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <Trophy className="h-12 w-12 text-red-500 mx-auto mb-4" />
//           <p className="text-red-600 mb-4">{error}</p>
//           <button
//             onClick={fetchGamificationData}
//             className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
//           >
//             Retry Loading Real Data
//           </button>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//       {/* Header with Real Data Indicator */}
//       <div className="mb-8">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">Sustainability Champions</h1>
//             <p className="text-gray-600">Real-time data from FreshTrack Excel datasets with ML sentiment analysis</p>
//           </div>
//           <div className="flex items-center space-x-2 bg-green-50 px-3 py-2 rounded-lg">
//             <Brain className="h-5 w-5 text-green-600" />
//             <span className="text-sm font-medium text-green-800">AI-Powered Analytics</span>
//           </div>
//         </div>
//       </div>

//       {/* Enhanced User Stats Overview with Real Data */}
//       <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
//         <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl text-white">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-purple-100">Total Points</p>
//               <p className="text-3xl font-bold">{userStats.points?.toLocaleString() || 0}</p>
//               <p className="text-xs text-purple-200 mt-1">From real donations</p>
//             </div>
//             <Star className="h-8 w-8 text-purple-200" />
//           </div>
//         </div>

//         <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-blue-100">Level</p>
//               <p className="text-3xl font-bold">{userStats.level || 1}</p>
//               <p className="text-xs text-blue-200 mt-1">Excel data driven</p>
//             </div>
//             <TrendingUp className="h-8 w-8 text-blue-200" />
//           </div>
//         </div>

//         <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl text-white">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-green-100">Donations</p>
//               <p className="text-3xl font-bold">{userStats.totalDonations || 0}</p>
//               <p className="text-xs text-green-200 mt-1">Real FreshTrack data</p>
//             </div>
//             <Heart className="h-8 w-8 text-green-200" />
//           </div>
//         </div>

//         <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-xl text-white">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-orange-100">Waste Reduced</p>
//               <p className="text-3xl font-bold">{userStats.wasteReduced || 0}</p>
//               <p className="text-xs text-orange-200 mt-1">Units saved</p>
//             </div>
//             <Leaf className="h-8 w-8 text-orange-200" />
//           </div>
//         </div>

//         <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 rounded-xl text-white">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-red-100">CO2 Saved</p>
//               <p className="text-3xl font-bold">{userStats.co2Saved || 0}</p>
//               <p className="text-xs text-red-200 mt-1">kg CO2 equivalent</p>
//             </div>
//             <Zap className="h-8 w-8 text-red-200" />
//           </div>
//         </div>
//       </div>

//       {/* Real Data Metrics Dashboard */}
//       {userStats.realDataMetrics && (
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
//           <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
//             <BarChart3 className="h-5 w-5 mr-2" />
//             Real-Time Performance Metrics
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="text-center">
//               <p className="text-2xl font-bold text-blue-600">{userStats.realDataMetrics.actionsThisWeek || 0}</p>
//               <p className="text-sm text-gray-600">Actions This Week</p>
//             </div>
//             <div className="text-center">
//               <p className="text-2xl font-bold text-green-600">{userStats.realDataMetrics.donationsThisMonth || 0}</p>
//               <p className="text-sm text-gray-600">Donations This Month</p>
//             </div>
//             <div className="text-center">
//               <p className="text-2xl font-bold text-purple-600">{userStats.realDataMetrics.avgFeedbackRating?.toFixed(1) || "N/A"}</p>
//               <p className="text-sm text-gray-600">Avg Feedback Rating</p>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Real Data Leaderboard */}
//         <div className="lg:col-span-2">
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-xl font-semibold text-gray-900 flex items-center">
//                 <Trophy className="h-5 w-5 mr-2" />
//                 Real Data Leaderboard
//               </h2>
//               <div className="flex items-center space-x-2">
//                 <div className="w-2 h-2 bg-green-500 rounded-full"></div>
//                 <span className="text-sm text-gray-600">Live Excel Data</span>
//               </div>
//             </div>
//             <div className="space-y-4">
//               {leaderboard.map((user, index) => (
//                 <div
//                   key={user.userId}
//                   className={`flex items-center justify-between p-4 rounded-lg ${
//                     user.isCurrentUser ? "bg-green-50 border-2 border-green-200" : "bg-gray-50"
//                   }`}
//                 >
//                   <div className="flex items-center space-x-4">
//                     <div className="flex items-center space-x-2">
//                       {getRankIcon(user.rank)}
//                       <span className="font-bold text-lg">#{user.rank}</span>
//                     </div>
//                     <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
//                       {user.avatar}
//                     </div>
//                     <div>
//                       <p className={`font-semibold ${user.isCurrentUser ? "text-green-900" : "text-gray-900"}`}>
//                         {user.name}
//                       </p>
//                       <p className="text-sm text-gray-600">{user.department}</p>
//                       {user.realDataMetrics && (
//                         <p className="text-xs text-blue-600">
//                           {user.realDataMetrics.donationsThisMonth} donations this month
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <p className="font-bold text-lg">{user.points?.toLocaleString()}</p>
//                     <p className="text-sm text-gray-600">Level {user.level}</p>
//                     <p className="text-xs text-green-600">{user.wasteReduced} units saved</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Real Data Challenges */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-8">
//             <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
//               <Target className="h-5 w-5 mr-2" />
//               Dynamic Challenges (Excel Data)
//             </h2>
//             <div className="space-y-6">
//               {challenges.map((challenge) => (
//                 <div key={challenge.id} className="border border-gray-200 rounded-lg p-4">
//                   <div className="flex items-start justify-between mb-3">
//                     <div>
//                       <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
//                       <p className="text-sm text-gray-600">{challenge.description}</p>
//                       <p className="text-xs text-blue-600 mt-1">Based on real FreshTrack data</p>
//                     </div>
//                     <div className="text-right">
//                       <p className="font-bold text-green-600">+{challenge.reward} pts</p>
//                       <p className="text-xs text-gray-500">{challenge.deadline}</p>
//                     </div>
//                   </div>
//                   <div className="mb-2">
//                     <div className="flex justify-between text-sm mb-1">
//                       <span>Progress (Real Data)</span>
//                       <span>{challenge.progress}%</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-2">
//                       <div
//                         className={`h-2 rounded-full ${getProgressColor(challenge.progress)}`}
//                         style={{ width: `${challenge.progress}%` }}
//                       ></div>
//                     </div>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span
//                       className={`px-2 py-1 rounded-full text-xs font-medium ${
//                         challenge.type === "weekly"
//                           ? "bg-blue-100 text-blue-800"
//                           : challenge.type === "monthly"
//                             ? "bg-purple-100 text-purple-800"
//                             : "bg-orange-100 text-orange-800"
//                       }`}
//                     >
//                       {challenge.type}
//                     </span>
//                     {challenge.progress >= 100 ? (
//                       <button
//                         onClick={() => completeChallenge(challenge.id)}
//                         className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
//                       >
//                         Complete
//                       </button>
//                     ) : (
//                       <button className="text-green-600 hover:text-green-700 text-sm font-medium">View Details</button>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Sidebar with Real Data */}
//         <div className="space-y-8">
//           {/* Sentiment Analysis Insights */}
//           {sentimentData && (
//             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//               <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
//                 <Brain className="h-5 w-5 mr-2" />
//                 AI Sentiment Analysis
//               </h2>
//               <div className="space-y-4">
//                 <div className="bg-blue-50 p-3 rounded-lg">
//                   <p className="text-sm font-medium text-blue-900">Model Performance</p>
//                   <p className="text-xs text-blue-700">
//                     Accuracy: {sentimentData.modelMetrics?.accuracy || 99}%
//                   </p>
//                   <p className="text-xs text-blue-700">
//                     Training Data: {sentimentData.modelMetrics?.trainingDataSize || 0} reviews
//                   </p>
//                 </div>
                
//                 {sentimentData.trends && sentimentData.trends.length > 0 && (
//                   <div>
//                     <p className="text-sm font-medium text-gray-700 mb-2">Recent Sentiment Trend</p>
//                     <div className="flex items-center space-x-2">
//                       <div className="flex-1 bg-gray-200 rounded-full h-2">
//                         <div 
//                           className="bg-green-500 h-2 rounded-full" 
//                           style={{ width: `${Math.max(0, (sentimentData.trends[sentimentData.trends.length - 1]?.avgSentiment + 1) * 50)}%` }}
//                         ></div>
//                       </div>
//                       <span className="text-xs text-gray-600">
//                         {sentimentData.trends[sentimentData.trends.length - 1]?.avgSentiment > 0 ? "Positive" : "Negative"}
//                       </span>
//                     </div>
//                   </div>
//                 )}
                
//                 {sentimentData.riskProducts > 0 && (
//                   <div className="bg-red-50 p-3 rounded-lg">
//                     <p className="text-sm font-medium text-red-900">Risk Alert</p>
//                     <p className="text-xs text-red-700">
//                       {sentimentData.riskProducts} products with negative sentiment detected
//                     </p>
//                   </div>
//                 )}
//               </div>
//             </div>
//           )}

//           {/* Real Achievements */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-6">Real Achievements</h2>
//             <div className="space-y-4">
//               {achievements.map((achievement) => (
//                 <div key={achievement.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
//                   <div
//                     className={`p-2 rounded-full ${
//                       achievement.type === "streak"
//                         ? "bg-red-100"
//                         : achievement.type === "donation"
//                           ? "bg-green-100"
//                           : achievement.type === "feedback"
//                             ? "bg-blue-100"
//                             : "bg-purple-100"
//                     }`}
//                   >
//                     {achievement.type === "streak" && <Zap className="h-4 w-4 text-red-600" />}
//                     {achievement.type === "donation" && <Heart className="h-4 w-4 text-green-600" />}
//                     {achievement.type === "level" && <Star className="h-4 w-4 text-blue-600" />}
//                     {achievement.type === "challenge" && <Target className="h-4 w-4 text-purple-600" />}
//                     {achievement.type === "feedback" && <Brain className="h-4 w-4 text-blue-600" />}
//                     {achievement.type === "action" && <Award className="h-4 w-4 text-orange-600" />}
//                   </div>
//                   <div className="flex-1">
//                     <p className="font-semibold text-gray-900 text-sm">{achievement.title}</p>
//                     <p className="text-xs text-gray-600">{achievement.description}</p>
//                     <div className="flex items-center justify-between mt-2">
//                       <span className="text-xs text-green-600 font-medium">+{achievement.points} pts</span>
//                       <span className="text-xs text-gray-500">
//                         {new Date(achievement.timestamp).toLocaleDateString()}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Real Badge Collection */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-6">Badge Collection</h2>
//             <div className="grid grid-cols-3 gap-4">
//               {badges.map((badge) => (
//                 <div
//                   key={badge.id}
//                   className={`p-4 rounded-lg text-center ${
//                     badge.earned ? "bg-green-50 border-2 border-green-200" : "bg-gray-50 border-2 border-gray-200"
//                   }`}
//                 >
//                   <div className={`mx-auto mb-2 ${badge.earned ? "text-green-600" : "text-gray-400"}`}>
//                     {getBadgeIcon(badge.icon)}
//                   </div>
//                   <p className={`text-xs font-medium ${badge.earned ? "text-green-900" : "text-gray-500"}`}>
//                     {badge.name}
//                   </p>
//                   {badge.earned && badge.earnedDate && (
//                     <p className="text-xs text-green-600 mt-1">{new Date(badge.earnedDate).toLocaleDateString()}</p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Rewards Store */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//             <h2 className="text-xl font-semibold text-gray-900 mb-6">Rewards Store</h2>
//             <div className="space-y-4">
//               {rewards.map((reward) => (
//                 <div
//                   key={reward.id}
//                   className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
//                 >
//                   <div className="flex items-center space-x-3">
//                     <Gift className="h-6 w-6 text-purple-600" />
//                     <div>
//                       <p className="font-medium text-gray-900">{reward.name}</p>
//                       <p className="text-sm text-gray-600">{reward.description}</p>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <p className="font-bold text-purple-600">{reward.cost} pts</p>
//                     {reward.canAfford ? (
//                       <button
//                         onClick={() => redeemReward(reward.id)}
//                         className="text-xs text-purple-600 hover:text-purple-700"
//                       >
//                         Redeem
//                       </button>
//                     ) : (
//                       <button className="text-xs text-gray-400" disabled>
//                         Need {reward.cost - (reward.userPoints || 0)} more
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default 

"use client"

import { useState, useEffect } from "react"
import {
  Trophy,
  Star,
  TrendingUp,
  Users,
  Award,
  Zap,
  Heart,
  Leaf,
  Crown,
  Medal,
  Gift,
  Target,
  Brain,
  BarChart3,
  RefreshCw,
} from "lucide-react"
import { useAuth } from "../hooks/useAuth"

const Gamification = () => {
  const { user } = useAuth()
  const [userStats, setUserStats] = useState(null)
  const [leaderboard, setLeaderboard] = useState([])
  const [challenges, setChallenges] = useState([])
  const [badges, setBadges] = useState([])
  const [achievements, setAchievements] = useState([])
  const [rewards, setRewards] = useState([])
  const [sentimentData, setSentimentData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    fetchAllGamificationData()
    // Set up real-time updates every 30 seconds
    const interval = setInterval(fetchAllGamificationData, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchAllGamificationData = async () => {
    try {
      setLoading(true)
      setError("")

      // Fetch all gamification data from real backend
      const [
        statsResponse,
        leaderboardResponse,
        challengesResponse,
        badgesResponse,
        achievementsResponse,
        rewardsResponse,
        overviewResponse,
      ] = await Promise.all([
        fetch(`http://localhost:5003/api/gamification/stats`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }),
        fetch(`http://localhost:5003/api/gamification/leaderboard?limit=10`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }),
        fetch(`http://localhost:5003/api/gamification/challenges`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }),
        fetch(`http://localhost:5003/api/gamification/badges`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }),
        fetch(`http://localhost:5003/api/gamification/achievements`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }),
        fetch(`http://localhost:5003/api/gamification/rewards`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }),
        fetch(`http://localhost:5003/api/gamification/overview`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }),
      ])

      // Parse all responses
      const statsData = await statsResponse.json()
      const leaderboardData = await leaderboardResponse.json()
      const challengesData = await challengesResponse.json()
      const badgesData = await badgesResponse.json()
      const achievementsData = await achievementsResponse.json()
      const rewardsData = await rewardsResponse.json()
      const overviewData = await overviewResponse.json()

      // Set all data
      setUserStats(statsData.data?.stats || null)
      setLeaderboard(leaderboardData.data?.leaderboard || [])
      setChallenges(challengesData.data?.challenges || [])
      setBadges(badgesData.data?.badges || [])
      setAchievements(achievementsData.data?.achievements || [])
      setRewards(rewardsData.data?.rewards || [])
      setSentimentData(overviewData.data?.sentimentAnalysis || null)
    } catch (err) {
      setError(`Failed to load gamification data: ${err.message}`)
      console.error("Gamification fetch error:", err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchAllGamificationData()
  }

  const completeChallenge = async (challengeId) => {
    try {
      const response = await fetch(`http://localhost:5003/api/gamification/challenges/${challengeId}/complete`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      })

      const result = await response.json()
      if (result.success) {
        alert(`🎉 Challenge completed! You earned ${result.data.pointsEarned} points!`)
        await fetchAllGamificationData() // Refresh all data
      } else {
        alert(`❌ Failed to complete challenge: ${result.message}`)
      }
    } catch (err) {
      console.error("Challenge completion error:", err)
      alert("Failed to complete challenge")
    }
  }

  const redeemReward = async (rewardId) => {
    try {
      const response = await fetch(`http://localhost:5003/api/gamification/rewards/${rewardId}/redeem`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
      })

      const result = await response.json()
      if (result.success) {
        alert(`🎁 Reward redeemed! You spent ${result.data.pointsSpent} points.`)
        await fetchAllGamificationData() // Refresh all data
      } else {
        alert(`❌ Failed to redeem reward: ${result.message}`)
      }
    } catch (err) {
      console.error("Reward redemption error:", err)
      alert("Failed to redeem reward")
    }
  }

  const getProgressColor = (progress) => {
    if (progress >= 80) return "bg-green-500"
    if (progress >= 60) return "bg-yellow-500"
    return "bg-blue-500"
  }

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Medal className="h-6 w-6 text-amber-600" />
      default:
        return <Trophy className="h-6 w-6 text-gray-400" />
    }
  }

  const getBadgeIcon = (iconName) => {
    const icons = {
      Heart: Heart,
      Leaf: Leaf,
      Users: Users,
      Zap: Zap,
      Award: Award,
      Star: Star,
    }
    const IconComponent = icons[iconName] || Award
    return <IconComponent className="h-8 w-8" />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading FreshTrack gamification data...</p>
          <p className="mt-2 text-sm text-gray-500">Connecting to Excel datasets...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Trophy className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchAllGamificationData}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
          >
            Retry Loading Data
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header with Real Data Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Sustainability Champions</h1>
            <p className="text-gray-600">Real-time data from FreshTrack Excel datasets with AI-powered insights</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 bg-green-50 px-3 py-2 rounded-lg">
              <Brain className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium text-green-800">AI-Powered Analytics</span>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <RefreshCw className={`h-4 w-4 text-blue-600 ${refreshing ? "animate-spin" : ""}`} />
              <span className="text-sm font-medium text-blue-800">{refreshing ? "Refreshing..." : "Refresh"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced User Stats Overview */}
      {userStats && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">Total Points</p>
                <p className="text-3xl font-bold">{userStats.points?.toLocaleString() || 0}</p>
                <p className="text-xs text-purple-200 mt-1">From real donations</p>
              </div>
              <Star className="h-8 w-8 text-purple-200" />
            </div>
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Level</p>
                <p className="text-3xl font-bold">{userStats.level || 1}</p>
                <p className="text-xs text-blue-200 mt-1">Data-driven progress</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-200" />
            </div>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Donations</p>
                <p className="text-3xl font-bold">{userStats.totalDonations || 0}</p>
                <p className="text-xs text-green-200 mt-1">Real FreshTrack data</p>
              </div>
              <Heart className="h-8 w-8 text-green-200" />
            </div>
          </div>
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-xl text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100">Waste Reduced</p>
                <p className="text-3xl font-bold">{userStats.wasteReduced || 0}</p>
                <p className="text-xs text-orange-200 mt-1">Units saved</p>
              </div>
              <Leaf className="h-8 w-8 text-orange-200" />
            </div>
          </div>
          <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 rounded-xl text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100">CO2 Saved</p>
                <p className="text-3xl font-bold">{userStats.co2Saved || 0}</p>
                <p className="text-xs text-red-200 mt-1">kg CO2 equivalent</p>
              </div>
              <Zap className="h-8 w-8 text-red-200" />
            </div>
          </div>
        </div>
      )}

      {/* Real Data Metrics Dashboard */}
      {userStats?.realDataMetrics && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <BarChart3 className="h-5 w-5 mr-2" />
            Real-Time Performance Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{userStats.realDataMetrics.actionsThisWeek || 0}</p>
              <p className="text-sm text-gray-600">Actions This Week</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{userStats.realDataMetrics.donationsThisMonth || 0}</p>
              <p className="text-sm text-gray-600">Donations This Month</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {userStats.realDataMetrics.avgFeedbackRating?.toFixed(1) || "N/A"}
              </p>
              <p className="text-sm text-gray-600">Avg Feedback Rating</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Leaderboard */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <Trophy className="h-5 w-5 mr-2" />
                Real-Time Leaderboard
              </h2>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600">Live Excel Data</span>
              </div>
            </div>
            <div className="space-y-4">
              {leaderboard.map((user, index) => (
                <div
                  key={user.userId}
                  className={`flex items-center justify-between p-4 rounded-lg ${
                    user.isCurrentUser ? "bg-green-50 border-2 border-green-200" : "bg-gray-50"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      {getRankIcon(user.rank)}
                      <span className="font-bold text-lg">#{user.rank}</span>
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {user.avatar}
                    </div>
                    <div>
                      <p className={`font-semibold ${user.isCurrentUser ? "text-green-900" : "text-gray-900"}`}>
                        {user.name}
                      </p>
                      <p className="text-sm text-gray-600">{user.department}</p>
                      {user.realDataMetrics && (
                        <p className="text-xs text-blue-600">
                          {user.realDataMetrics.donationsThisMonth} donations this month
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{user.points?.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Level {user.level}</p>
                    <p className="text-xs text-green-600">{user.wasteReduced} units saved</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <Target className="h-5 w-5 mr-2" />
              Active Challenges (Real Data Based)
            </h2>
            <div className="space-y-6">
              {challenges.map((challenge) => (
                <div key={challenge.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
                      <p className="text-sm text-gray-600">{challenge.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">+{challenge.reward} pts</p>
                      <p className="text-xs text-gray-500">{challenge.deadline}</p>
                    </div>
                  </div>
                  <div className="mb-2">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span>{challenge.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${getProgressColor(challenge.progress)}`}
                        style={{ width: `${challenge.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        challenge.type === "weekly"
                          ? "bg-blue-100 text-blue-800"
                          : challenge.type === "monthly"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-orange-100 text-orange-800"
                      }`}
                    >
                      {challenge.type}
                    </span>
                    {challenge.progress >= 100 ? (
                      <button
                        onClick={() => completeChallenge(challenge.id)}
                        className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                      >
                        Complete
                      </button>
                    ) : (
                      <button className="text-green-600 hover:text-green-700 text-sm font-medium">View Details</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Sentiment Analysis Insights */}
          {sentimentData && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Brain className="h-5 w-5 mr-2" />
                AI Sentiment Analysis
              </h2>
              <div className="space-y-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-blue-900">Model Performance</p>
                  <p className="text-xs text-blue-700">Accuracy: {sentimentData.modelMetrics?.accuracy || 99}%</p>
                  <p className="text-xs text-blue-700">
                    Training Data: {sentimentData.modelMetrics?.trainingDataSize || 0} reviews
                  </p>
                </div>

                {sentimentData.trends && sentimentData.trends.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Recent Sentiment Trend</p>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{
                            width: `${Math.max(0, (sentimentData.trends[sentimentData.trends.length - 1]?.avgSentiment + 1) * 50)}%`,
                          }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600">
                        {sentimentData.trends[sentimentData.trends.length - 1]?.avgSentiment > 0
                          ? "Positive"
                          : "Negative"}
                      </span>
                    </div>
                  </div>
                )}

                {sentimentData.riskProducts > 0 && (
                  <div className="bg-red-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-red-900">Risk Alert</p>
                    <p className="text-xs text-red-700">
                      {sentimentData.riskProducts} products with negative sentiment detected
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Achievements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Achievements</h2>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div
                    className={`p-2 rounded-full ${
                      achievement.type === "streak"
                        ? "bg-red-100"
                        : achievement.type === "donation"
                          ? "bg-green-100"
                          : achievement.type === "feedback"
                            ? "bg-blue-100"
                            : "bg-purple-100"
                    }`}
                  >
                    {achievement.type === "streak" && <Zap className="h-4 w-4 text-red-600" />}
                    {achievement.type === "donation" && <Heart className="h-4 w-4 text-green-600" />}
                    {achievement.type === "level" && <Star className="h-4 w-4 text-blue-600" />}
                    {achievement.type === "challenge" && <Target className="h-4 w-4 text-purple-600" />}
                    {achievement.type === "feedback" && <Brain className="h-4 w-4 text-blue-600" />}
                    {achievement.type === "action" && <Award className="h-4 w-4 text-orange-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 text-sm">{achievement.title}</p>
                    <p className="text-xs text-gray-600">{achievement.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-green-600 font-medium">+{achievement.points} pts</span>
                      <span className="text-xs text-gray-500">
                        {new Date(achievement.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Badge Collection */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Badge Collection</h2>
            <div className="grid grid-cols-3 gap-4">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-lg text-center ${
                    badge.earned ? "bg-green-50 border-2 border-green-200" : "bg-gray-50 border-2 border-gray-200"
                  }`}
                >
                  <div className={`mx-auto mb-2 ${badge.earned ? "text-green-600" : "text-gray-400"}`}>
                    {getBadgeIcon(badge.icon)}
                  </div>
                  <p className={`text-xs font-medium ${badge.earned ? "text-green-900" : "text-gray-500"}`}>
                    {badge.name}
                  </p>
                  {badge.earned && badge.earnedDate && (
                    <p className="text-xs text-green-600 mt-1">{new Date(badge.earnedDate).toLocaleDateString()}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Rewards Store */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Rewards Store</h2>
            <div className="space-y-4">
              {rewards.map((reward) => (
                <div
                  key={reward.id}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <Gift className="h-6 w-6 text-purple-600" />
                    <div>
                      <p className="font-medium text-gray-900">{reward.name}</p>
                      <p className="text-sm text-gray-600">{reward.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-purple-600">{reward.cost} pts</p>
                    {reward.canAfford ? (
                      <button
                        onClick={() => redeemReward(reward.id)}
                        className="text-xs text-purple-600 hover:text-purple-700"
                      >
                        Redeem
                      </button>
                    ) : (
                      <button className="text-xs text-gray-400" disabled>
                        Need {reward.cost - (reward.userPoints || 0)} more
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Gamification
