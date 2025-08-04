const express = require('express')
const { auth } = require('../middleware/auth')

const router = express.Router()

router.post('/create-intent', auth, (req, res) => {
  res.json({ success: true, message: 'Payment intent created', data: { clientSecret: 'dummy_secret' } })
})

router.post('/webhook', (req, res) => {
  res.json({ success: true, message: 'Webhook processed' })
})

router.get('/history', auth, (req, res) => {
  res.json({ success: true, message: 'Payment history retrieved', data: { payments: [] } })
})

module.exports = router