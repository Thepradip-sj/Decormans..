const BRAND = 'DECORMANS';
const COLOR = '#E96857';

// Stops visitor input from being treated as HTML
const esc = (v = '') =>
  String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
           .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const row = (label, value) => `
  <tr>
    <td style="padding:12px 0;border-bottom:1px solid #eee4dc;width:140px;font-size:13px;color:#8a7f77;text-transform:uppercase;letter-spacing:.5px;vertical-align:top;">${label}</td>
    <td style="padding:12px 0;border-bottom:1px solid #eee4dc;font-size:15px;color:#2b2b2b;vertical-align:top;">${value}</td>
  </tr>`;

module.exports = function buildEnquiryEmail(data, meta = {}) {
  const time = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short'
  });
  const service = data.service || 'Not specified (home page form)';
  const phoneDigits = data.phone.replace(/[^\d+]/g, '');
  const replySubject = encodeURIComponent(`Re: Your enquiry with ${BRAND}`);
  const source = meta.source ? esc(meta.source) : 'Website';

  const subject = `New Enquiry: ${data.name}${data.service ? ' | ' + data.service : ''}`;

  const text = [
    `NEW WEBSITE ENQUIRY - ${BRAND}`,
    `Received: ${time} (IST)`,
    '',
    `Name:    ${data.name}`,
    `Email:   ${data.email}`,
    `Phone:   ${data.phone}`,
    `City:    ${data.city || '-'}`,
    `Service: ${service}`,
    '',
    'Project details:',
    data.details || '(not provided)',
    '',
    'Reply to this email to respond to the customer directly.'
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:0;background:#f4eee8;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4eee8;padding:28px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;font-family:Arial,Helvetica,sans-serif;">

        <tr><td style="background:${COLOR};padding:26px 32px;">
          <div style="font-family:Georgia,'Times New Roman',serif;font-size:26px;letter-spacing:3px;color:#ffffff;">${BRAND}</div>
          <div style="font-size:13px;color:#ffe3dd;margin-top:4px;">New website enquiry</div>
        </td></tr>

        <tr><td style="padding:28px 32px 8px;">
          <div style="font-size:20px;color:#1a1a1a;font-weight:bold;">${esc(data.name)} has sent an enquiry</div>
          <div style="font-size:13px;color:#8a7f77;margin-top:6px;">Received ${esc(time)} (IST) &bull; ${source}</div>
        </td></tr>

        <tr><td style="padding:8px 32px 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${row('Name', esc(data.name))}
            ${row('Email', `<a href="mailto:${esc(data.email)}" style="color:${COLOR};text-decoration:none;">${esc(data.email)}</a>`)}
            ${row('Phone', `<a href="tel:${esc(phoneDigits)}" style="color:${COLOR};text-decoration:none;">${esc(data.phone)}</a>`)}
            ${row('City', esc(data.city || '-'))}
            ${row('Service', esc(service))}
          </table>
        </td></tr>

        <tr><td style="padding:22px 32px 6px;">
          <div style="font-size:13px;color:#8a7f77;text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px;">Project details</div>
          <div style="background:#faf6f2;border-left:4px solid ${COLOR};padding:16px 18px;font-size:15px;line-height:1.6;color:#2b2b2b;">
            ${data.details ? esc(data.details).replace(/\r?\n/g, '<br>') : '<span style="color:#8a7f77;">Not provided</span>'}
          </div>
        </td></tr>

        <tr><td style="padding:26px 32px 32px;">
          <table role="presentation" cellpadding="0" cellspacing="0"><tr>
            <td style="background:${COLOR};">
              <a href="mailto:${esc(data.email)}?subject=${replySubject}" style="display:inline-block;padding:13px 24px;font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none;">Reply to ${esc(data.name.split(' ')[0])}</a>
            </td>
            <td width="12"></td>
            <td style="border:1px solid #1a1a1a;">
              <a href="tel:${esc(phoneDigits)}" style="display:inline-block;padding:12px 24px;font-size:14px;font-weight:bold;color:#1a1a1a;text-decoration:none;">Call now</a>
            </td>
          </tr></table>
        </td></tr>

        <tr><td style="background:#242321;padding:18px 32px;font-size:12px;color:#b8b8b8;line-height:1.6;">
          This message was sent automatically from the ${BRAND} website contact form.<br>
          You can also reply directly to this email to reach the customer.
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
};
