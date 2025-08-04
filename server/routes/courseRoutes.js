const express = require('express')
const { auth, optionalAuth } = require('../middleware/auth')

const router = express.Router()

// @route   GET /api/courses
// @desc    Get all courses
// @access  Public
router.get('/', optionalAuth, (req, res) => {
  res.json({
    success: true,
    message: 'Courses retrieved successfully',
    data: { courses: [] }
  })
})

// @route   GET /api/courses/:id
// @desc    Get course by ID
// @access  Public
router.get('/:id', optionalAuth, (req, res) => {
  res.json({
    success: true,
    message: 'Course retrieved successfully',
    data: { course: {} }
  })
})

// @route   POST /api/courses/:id/enroll
// @desc    Enroll in course
// @access  Private
router.post('/:id/enroll', auth, (req, res) => {
  res.json({
    success: true,
    message: 'Enrolled successfully'
  })
})

module.exports = router