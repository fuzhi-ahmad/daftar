const express = require('express')
const { auth, optionalAuth } = require('../middleware/auth')

const router = express.Router()

router.get('/', optionalAuth, (req, res) => {
  res.json({ success: true, message: 'Bootcamps retrieved', data: { bootcamps: [] } })
})

router.get('/:id', optionalAuth, (req, res) => {
  res.json({ success: true, message: 'Bootcamp retrieved', data: { bootcamp: {} } })
})

router.post('/:id/enroll', auth, (req, res) => {
  res.json({ success: true, message: 'Enrolled in bootcamp successfully' })
})

module.exports = router