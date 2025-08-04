const express = require('express')
const { auth, optionalAuth } = require('../middleware/auth')

const router = express.Router()

router.get('/discussions', optionalAuth, (req, res) => {
  res.json({ success: true, message: 'Discussions retrieved', data: { discussions: [] } })
})

router.post('/discussions', auth, (req, res) => {
  res.json({ success: true, message: 'Discussion created successfully' })
})

router.get('/discussions/:id', optionalAuth, (req, res) => {
  res.json({ success: true, message: 'Discussion retrieved', data: { discussion: {} } })
})

router.post('/discussions/:id/comments', auth, (req, res) => {
  res.json({ success: true, message: 'Comment added successfully' })
})

module.exports = router