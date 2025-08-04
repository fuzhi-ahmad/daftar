const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const compression = require('compression')
const rateLimit = require('express-rate-limit')
const slowDown = require('express-slow-down')
const { createServer } = require('http')
const { Server } = require('socket.io')
require('dotenv').config()

// Import routes
const authRoutes = require('./routes/authRoutes')
const userRoutes = require('./routes/userRoutes')
const courseRoutes = require('./routes/courseRoutes')
const bootcampRoutes = require('./routes/bootcampRoutes')
const mentoringRoutes = require('./routes/mentoringRoutes')
const forumRoutes = require('./routes/forumRoutes')
const paymentRoutes = require('./routes/paymentRoutes')
const adminRoutes = require('./routes/adminRoutes')

// Import middleware
const errorHandler = require('./middleware/errorHandler')
const notFound = require('./middleware/notFound')

const app = express()
const httpServer = createServer(app)

// Initialize Socket.IO
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST"]
  }
})

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
})

// Speed limiting (slow down repeated requests)
const speedLimiter = slowDown({
  windowMs: 15 * 60 * 1000, // 15 minutes
  delayAfter: 50, // allow 50 requests per 15 minutes, then...
  delayMs: 500 // begin adding 500ms of delay per request above 50
})

// Middleware
app.use(helmet())
app.use(compression())
app.use(morgan('combined'))
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Apply rate limiting to all requests
app.use(limiter)
app.use(speedLimiter)

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/bootcamps', bootcampRoutes)
app.use('/api/mentoring', mentoringRoutes)
app.use('/api/forum', forumRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/admin', adminRoutes)

// Serve static files
app.use('/uploads', express.static('uploads'))

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  // Join user to their personal room
  socket.on('join', (userId) => {
    socket.join(`user_${userId}`)
    console.log(`User ${userId} joined their room`)
  })

  // Join discussion room
  socket.on('join_discussion', (discussionId) => {
    socket.join(`discussion_${discussionId}`)
    console.log(`User joined discussion ${discussionId}`)
  })

  // Handle new message in discussion
  socket.on('new_message', (data) => {
    const { discussionId, message, user } = data
    // Broadcast to all users in the discussion room
    socket.to(`discussion_${discussionId}`).emit('message_received', {
      message,
      user,
      timestamp: new Date()
    })
  })

  // Handle mentoring session
  socket.on('join_mentoring', (sessionId) => {
    socket.join(`mentoring_${sessionId}`)
    console.log(`User joined mentoring session ${sessionId}`)
  })

  // Handle video call signaling for mentoring
  socket.on('offer', (data) => {
    socket.to(`mentoring_${data.sessionId}`).emit('offer', data)
  })

  socket.on('answer', (data) => {
    socket.to(`mentoring_${data.sessionId}`).emit('answer', data)
  })

  socket.on('ice-candidate', (data) => {
    socket.to(`mentoring_${data.sessionId}`).emit('ice-candidate', data)
  })

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id)
  })
})

// Make io available to routes
app.set('io', io)

// Error handling middleware (must be last)
app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📊 Environment: ${process.env.NODE_ENV}`)
  console.log(`🌐 API URL: http://localhost:${PORT}`)
  console.log(`📚 API Documentation: http://localhost:${PORT}/api/docs`)
})