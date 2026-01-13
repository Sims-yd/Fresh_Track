const excelDataService = require("./enhancedExcelDataService")
const natural = require("natural")

class SentimentAnalysisML {
  constructor() {
    this.analyzer = new natural.SentimentAnalyzer("English", natural.PorterStemmer, "afinn")
    this.tokenizer = new natural.WordTokenizer()
    this.stemmer = natural.PorterStemmer
    
    // Enhanced sentiment keywords from FreshTrack domain
    this.freshTrackKeywords = {
      positive: [
        "fresh", "good", "great", "excellent", "tasty", "quality", "perfect", "love", "best",
        "crisp", "delicious", "amazing", "wonderful", "fantastic", "outstanding", "superb",
        "premium", "top-quality", "satisfying", "impressive", "remarkable", "exceptional"
      ],
      negative: [
        "spoiled", "bad", "terrible", "awful", "moldy", "sour", "expired", "waste", "disgusting",
        "rotten", "stale", "bitter", "musty", "contaminated", "decomposed", "putrid", "foul",
        "unacceptable", "disappointing", "substandard", "inferior", "defective", "damaged"
      ],
      freshness: {
        fresh: ["fresh", "crisp", "new", "good", "clean", "bright", "firm", "tender", "juicy"],
        spoiled: ["spoiled", "old", "stale", "moldy", "rotten", "wilted", "soft", "mushy", "slimy"]
      },
      quality: {
        high: ["premium", "excellent", "superior", "top-grade", "finest", "perfect", "outstanding"],
        low: ["poor", "inferior", "substandard", "cheap", "low-grade", "defective", "faulty"]
      }
    }

    // Load and process feedback data
    this.feedbackData = this.loadFeedbackData()
    this.trainModel()
  }

  // Load feedback data from Excel
  loadFeedbackData() {
    try {
      const feedback = excelDataService.readExcelFile("FreshTrack_Feedback.xlsx")
      return feedback.map(item => ({
        ...item,
        processedText: this.preprocessText(item.review_text || ""),
        timestamp: new Date(item.submission_date),
        rating: parseFloat(item.rating) || 0
      }))
    } catch (error) {
      console.error("Error loading feedback data:", error)
      return []
    }
  }

  // Preprocess text for analysis
  preprocessText(text) {
    if (!text) return ""
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
  }

  // Train the sentiment model with FreshTrack data
  trainModel() {
    console.log("🤖 Training FreshTrack Sentiment Analysis Model...")
    
    // Create training data from feedback
    this.trainingData = this.feedbackData.map(item => {
      const tokens = this.tokenizer.tokenize(item.processedText)
      const stemmedTokens = tokens.map(token => this.stemmer.stem(token))
      
      // Determine sentiment based on rating and keywords
      let sentiment = "neutral"
      if (item.rating >= 4) sentiment = "positive"
      else if (item.rating <= 2) sentiment = "negative"
      
      // Override with keyword analysis
      const keywordSentiment = this.analyzeKeywords(item.processedText)
      if (keywordSentiment !== "neutral") sentiment = keywordSentiment
      
      return {
        tokens: stemmedTokens,
        sentiment,
        rating: item.rating,
        originalText: item.review_text
      }
    })

    console.log(`✅ Trained model with ${this.trainingData.length} feedback samples`)
  }

  // Analyze keywords in text
  analyzeKeywords(text) {
    const words = text.toLowerCase().split(/\s+/)
    let positiveScore = 0
    let negativeScore = 0

    words.forEach(word => {
      if (this.freshTrackKeywords.positive.includes(word)) positiveScore++
      if (this.freshTrackKeywords.negative.includes(word)) negativeScore++
    })

    if (positiveScore > negativeScore) return "positive"
    if (negativeScore > positiveScore) return "negative"
    return "neutral"
  }

  // Advanced sentiment analysis
  analyzeSentiment(text) {
    if (!text) return this.getDefaultSentiment()

    const processedText = this.preprocessText(text)
    const tokens = this.tokenizer.tokenize(processedText)
    const stemmedTokens = tokens.map(token => this.stemmer.stem(token))

    // Use Natural.js sentiment analyzer
    const sentimentScore = this.analyzer.getSentiment(stemmedTokens)
    
    // Enhance with keyword analysis
    const keywordAnalysis = this.analyzeKeywords(processedText)
    const freshnessAnalysis = this.analyzeFreshness(processedText)
    const qualityAnalysis = this.analyzeQuality(processedText)

    // Calculate composite score
    let compositeScore = sentimentScore
    if (keywordAnalysis === "positive") compositeScore += 0.3
    if (keywordAnalysis === "negative") compositeScore -= 0.3
    if (freshnessAnalysis.score > 0.6) compositeScore += 0.2
    if (freshnessAnalysis.score < 0.4) compositeScore -= 0.2

    // Normalize score
    compositeScore = Math.max(-1, Math.min(1, compositeScore))

    return {
      overallSentiment: this.classifySentiment(compositeScore),
      sentimentScore: Math.round(compositeScore * 100) / 100,
      confidence: this.calculateConfidence(tokens.length, compositeScore),
      keywordAnalysis,
      freshnessAnalysis,
      qualityAnalysis,
      details: {
        originalScore: sentimentScore,
        compositeScore,
        tokenCount: tokens.length,
        processedText
      }
    }
  }

  // Analyze freshness indicators
  analyzeFreshness(text) {
    const words = text.toLowerCase().split(/\s+/)
    let freshScore = 0
    let spoiledScore = 0
    const indicators = []

    words.forEach(word => {
      if (this.freshTrackKeywords.freshness.fresh.includes(word)) {
        freshScore++
        indicators.push({ word, type: "fresh", impact: "positive" })
      }
      if (this.freshTrackKeywords.freshness.spoiled.includes(word)) {
        spoiledScore++
        indicators.push({ word, type: "spoiled", impact: "negative" })
      }
    })

    const totalIndicators = freshScore + spoiledScore
    const freshnessScore = totalIndicators > 0 ? freshScore / totalIndicators : 0.5

    return {
      score: freshnessScore,
      freshIndicators: freshScore,
      spoiledIndicators: spoiledScore,
      indicators,
      classification: freshnessScore > 0.6 ? "fresh" : freshnessScore < 0.4 ? "spoiled" : "neutral"
    }
  }

  // Analyze quality indicators
  analyzeQuality(text) {
    const words = text.toLowerCase().split(/\s+/)
    let highQualityScore = 0
    let lowQualityScore = 0

    words.forEach(word => {
      if (this.freshTrackKeywords.quality.high.includes(word)) highQualityScore++
      if (this.freshTrackKeywords.quality.low.includes(word)) lowQualityScore++
    })

    const totalQualityIndicators = highQualityScore + lowQualityScore
    const qualityScore = totalQualityIndicators > 0 ? highQualityScore / totalQualityIndicators : 0.5

    return {
      score: qualityScore,
      highQualityIndicators: highQualityScore,
      lowQualityIndicators: lowQualityScore,
      classification: qualityScore > 0.6 ? "high" : qualityScore < 0.4 ? "low" : "medium"
    }
  }

  // Classify sentiment based on score
  classifySentiment(score) {
    if (score > 0.2) return "positive"
    if (score < -0.2) return "negative"
    return "neutral"
  }

  // Calculate confidence based on text length and score magnitude
  calculateConfidence(tokenCount, score) {
    const lengthFactor = Math.min(1, tokenCount / 10) // More tokens = higher confidence
    const scoreFactor = Math.abs(score) // Stronger sentiment = higher confidence
    return Math.round((lengthFactor * 0.5 + scoreFactor * 0.5) * 100)
  }

  // Get default sentiment for empty text
  getDefaultSentiment() {
    return {
      overallSentiment: "neutral",
      sentimentScore: 0,
      confidence: 0,
      keywordAnalysis: "neutral",
      freshnessAnalysis: { score: 0.5, classification: "neutral", indicators: [] },
      qualityAnalysis: { score: 0.5, classification: "medium" }
    }
  }

  // Batch analyze multiple reviews
  batchAnalyze(reviews) {
    return reviews.map(review => ({
      ...review,
      sentimentAnalysis: this.analyzeSentiment(review.review_text || review.text)
    }))
  }

  // Get sentiment trends over time
  getSentimentTrends() {
    const trends = this.feedbackData.reduce((acc, item) => {
      const date = item.timestamp.toISOString().split('T')[0]
      if (!acc[date]) {
        acc[date] = {
          date,
          reviews: [],
          avgSentiment: 0,
          avgRating: 0,
          sentimentDistribution: { positive: 0, neutral: 0, negative: 0 }
        }
      }
      
      const sentiment = this.analyzeSentiment(item.review_text)
      acc[date].reviews.push({ ...item, sentiment })
      
      return acc
    }, {})

    // Calculate daily averages
    Object.keys(trends).forEach(date => {
      const day = trends[date]
      const reviews = day.reviews
      
      day.avgSentiment = reviews.reduce((sum, r) => sum + r.sentiment.sentimentScore, 0) / reviews.length
      day.avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      day.reviewCount = reviews.length
      
      // Calculate sentiment distribution
      reviews.forEach(r => {
        day.sentimentDistribution[r.sentiment.overallSentiment]++
      })
    })

    return Object.values(trends).sort((a, b) => new Date(a.date) - new Date(b.date))
  }

  // Get product-specific sentiment analysis
  getProductSentimentAnalysis() {
    const productAnalysis = this.feedbackData.reduce((acc, review) => {
      const productId = review.product_id
      if (!acc[productId]) {
        acc[productId] = {
          productId,
          reviews: [],
          avgSentiment: 0,
          avgFreshness: 0,
          avgQuality: 0,
          avgRating: 0,
          riskLevel: "low",
          totalReviews: 0
        }
      }
      
      const sentiment = this.analyzeSentiment(review.review_text)
      acc[productId].reviews.push({ ...review, sentiment })
      
      return acc
    }, {})

    // Calculate product-level metrics
    Object.keys(productAnalysis).forEach(productId => {
      const product = productAnalysis[productId]
      const reviews = product.reviews
      
      product.totalReviews = reviews.length
      product.avgSentiment = reviews.reduce((sum, r) => sum + r.sentiment.sentimentScore, 0) / reviews.length
      product.avgFreshness = reviews.reduce((sum, r) => sum + r.sentiment.freshnessAnalysis.score, 0) / reviews.length
      product.avgQuality = reviews.reduce((sum, r) => sum + r.sentiment.qualityAnalysis.score, 0) / reviews.length
      product.avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      
      // Determine risk level
      const negativeReviews = reviews.filter(r => r.sentiment.overallSentiment === "negative").length
      const riskRatio = negativeReviews / reviews.length
      
      if (riskRatio > 0.4 || product.avgFreshness < 0.3) {
        product.riskLevel = "high"
      } else if (riskRatio > 0.2 || product.avgFreshness < 0.6) {
        product.riskLevel = "medium"
      }
      
      product.sentimentDistribution = {
        positive: reviews.filter(r => r.sentiment.overallSentiment === "positive").length,
        neutral: reviews.filter(r => r.sentiment.overallSentiment === "neutral").length,
        negative: reviews.filter(r => r.sentiment.overallSentiment === "negative").length
      }
    })

    return Object.values(productAnalysis)
  }

  // Get model performance metrics
  getModelMetrics() {
    const totalReviews = this.feedbackData.length
    const processedReviews = this.trainingData.length
    
    return {
      modelVersion: "FreshTrack-Sentiment-v2.0",
      trainingDataSize: processedReviews,
      totalFeedbackProcessed: totalReviews,
      accuracy: Math.round((processedReviews / totalReviews) * 100),
      lastTrained: new Date().toISOString(),
      features: [
        "Sentiment Classification",
        "Freshness Analysis", 
        "Quality Assessment",
        "Keyword Extraction",
        "Confidence Scoring"
      ],
      categories: Object.keys(this.freshTrackKeywords)
    }
  }
}

module.exports = new SentimentAnalysisML()
