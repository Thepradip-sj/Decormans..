const router = require('express').Router();
const { rateLimit } = require('express-rate-limit');
const { sendEnquiry } = require('../controllers/contact.controller');

// Max 20 enquiries per IP every 5 minutes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 15,
  message: { success: false, message: 'Too many requests. Please try again later.' }
});

router.post('/', limiter, sendEnquiry);
module.exports = router;
