const transporter = require('../config/mailer');
const validate = require('../utils/validate');
const buildEnquiryEmail = require('../utils/emailTemplate');

exports.sendEnquiry = async (req, res) => {
  // Honeypot: real visitors never fill this hidden field
  if (req.body?.website) return res.json({ success: true, message: 'Thank you!' });

  const { data, error } = validate(req.body);
  if (error) return res.status(400).json({ success: false, message: error });

  // Which page the form was sent from (e.g. /contact.html)
  let source = 'Website';
  try {
    const ref = req.get('referer');
    if (ref) source = 'Page: ' + new URL(ref).pathname;
  } catch {}

  const { subject, text, html } = buildEnquiryEmail(data, { source });

  try {
    await transporter.sendMail({
      from: `"DECORMANS Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: data.email, // "Reply" goes to the customer
      subject,
      text,
      html
    });
    res.json({ success: true, message: 'Thank you! Your enquiry has been sent.' });
  } catch (err) {
    console.error('Mail error:', err.message);
    res.status(500).json({ success: false, message: 'Could not send. Please try again later.' });
  }
};