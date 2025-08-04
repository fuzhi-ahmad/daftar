const express = require('express')
const { body } = require('express-validator')
const authController = require('../controllers/authController')
const { auth } = require('../middleware/auth')

const router = express.Router()

// @route   POST /api/auth/register
// @desc    Register user
// @access  Public
router.post('/register', [
  body('name', 'Name is required').not().isEmpty(),
  body('email', 'Please include a valid email').isEmail(),
  body('password', 'Password must be 6 or more characters').isLength({ min: 6 })
], authController.register)

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', [
  body('email', 'Please include a valid email').isEmail(),
  body('password', 'Password is required').exists()
], authController.login)

// @route   POST /api/auth/google
// @desc    Google OAuth login
// @access  Public
router.post('/google', authController.googleLogin)

// @route   POST /api/auth/forgot-password
// @desc    Send password reset email
// @access  Public
router.post('/forgot-password', [
  body('email', 'Please include a valid email').isEmail()
], authController.forgotPassword)

// @route   POST /api/auth/reset-password
// @desc    Reset password with token
// @access  Public
router.post('/reset-password', [
  body('token', 'Token is required').not().isEmpty(),
  body('password', 'Password must be 6 or more characters').isLength({ min: 6 })
], authController.resetPassword)

// @route   GET /api/auth/verify
// @desc    Verify JWT token
// @access  Private
router.get('/verify', auth, authController.verifyToken)

// @route   POST /api/auth/refresh
// @desc    Refresh JWT token
// @access  Private
router.post('/refresh', auth, authController.refreshToken)

// @route   POST /api/auth/verify-email
// @desc    Send email verification
// @access  Private
router.post('/verify-email', auth, authController.sendEmailVerification)

// @route   POST /api/auth/confirm-email
// @desc    Confirm email verification
// @access  Public
router.post('/confirm-email', [
  body('token', 'Token is required').not().isEmpty()
], authController.confirmEmail)

// @route   POST /api/auth/logout
// @desc    Logout user
// @access  Private
router.post('/logout', auth, authController.logout)

module.exports = router