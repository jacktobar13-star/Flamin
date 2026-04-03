const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { name, email, phone, message, orderType } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, error: 'Name is required.' });
  }

  if (!email || !email.trim()) {
    return res.status(400).json({ success: false, error: 'Email is required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'Please enter a valid email address.' });
  }

  console.log('─────────────────────────────────');
  console.log('[Contact Form]', new Date().toISOString());
  console.log(`  Name:       ${name}`);
  console.log(`  Email:      ${email}`);
  console.log(`  Phone:      ${phone || 'Not provided'}`);
  console.log(`  Order Type: ${orderType || 'Not specified'}`);
  console.log(`  Message:    ${message || 'No message'}`);
  console.log('─────────────────────────────────');

  res.json({
    success: true,
    message: "Thanks! We'll be in touch within 24 hours.",
  });
});

module.exports = router;
