const express = require('express')
const { auth, mentorAuth } = require('../middleware/auth')

const router = express.Router()

router.get('/', auth, (req, res) => {
  res.json({ success: true, message: 'Mentoring sessions retrieved', data: { sessions: [] } })
})

router.post('/book', auth, (req, res) => {
  res.json({ success: true, message: 'Mentoring session booked successfully' })
})

router.get('/mentors', (req, res) => {
  res.json({ success: true, message: 'Mentors retrieved', data: { mentors: [] } })
})

module.exports = router