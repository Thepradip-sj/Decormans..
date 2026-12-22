const transporter = require('../config/mailer');
const validate = require('../utils/validate');

exports.sendEnquiry = async (req, res) => {
  // Honeypot: real visitors never fill this hidden field
  if (req.body?.website) return res.json({ success: true, message: 'Thank you!' });

  const { data, error } = validate(req.body);
  if (error) return res.status(400).json({ success: false, message: error });

  try {
    await transporter.sendMail({
      from: `"Client's Enquiry" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: data.email, // "Reply" goes to the customer
      subject: `New enquiry from ${data.name}${data.service ? ' - ' + data.service : ''}`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `City: ${data.city}`,
        `Service: ${data.service || 'Not specified (home page form)'}`,
        '',
        'Project details:',
        data.details || '(not provided)'
      ].join('\n')
    });
    res.json({ success: true, message: 'Thank you! Your enquiry has been sent.' });
  } catch (err) {
    console.error('Mail error:', err.message);
    res.status(500).json({ success: false, message: 'Could not send. Please try again later.' });
  }
};
