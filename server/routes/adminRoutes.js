const express = require('express')
const { auth, adminAuth } = require('../middleware/auth')

const router = express.Router()

// Apply admin auth to all routes
router.use(auth, adminAuth)

router.get('/dashboard', (req, res) => {
  res.json({ success: true, message: 'Admin dashboard data', data: { stats: {} } })
})

router.get('/users', (req, res) => {
  res.json({ success: true, message: 'Users retrieved', data: { users: [] } })
})

router.get('/courses', (req, res) => {
  res.json({ success: true, message: 'Courses retrieved', data: { courses: [] } })
})

router.post('/courses', (req, res) => {
  res.json({ success: true, message: 'Course created successfully' })
})

module.exports = router