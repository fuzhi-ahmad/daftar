const express = require('express')
const { auth } = require('../middleware/auth')

const router = express.Router()

// @route   GET /api/users/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', auth, (req, res) => {
  res.json({
    success: true,
    message: 'User profile retrieved',
    data: { user: req.user }
  })
})

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, (req, res) => {
  res.json({
    success: true,
    message: 'Profile updated successfully'
  })
})

module.exports = router