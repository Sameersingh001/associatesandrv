const BREVO_ENDPOINT = 'https://api.brevo.com/v3/smtp/email';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isBrevoConfigured() {
  const key = process.env.BREVO_API_KEY?.trim();
  return Boolean(key && key !== 'your_brevo_v3_api_key_here');
}

export function getBrevoConfigSummary() {
  return {
    configured: isBrevoConfigured(),
    senderEmail: process.env.BREVO_SENDER_EMAIL || 'noreply@associatesandrv.in',
    senderName: process.env.BREVO_SENDER_NAME || 'Ravindra Vikram Law Associates',
    recipientEmail: process.env.BREVO_RECIPIENT_EMAIL || 'office@associatesandrv.in',
  };
}

async function sendBrevoEmail({ to, replyTo, subject, htmlContent, textContent }) {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!isBrevoConfigured()) {
    return {
      sent: false,
      skipped: true,
      reason: 'BREVO_API_KEY is not configured in environment variables.',
    };
  }

  const senderName = process.env.BREVO_SENDER_NAME || 'Ravindra Vikram Law Associates';
  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'noreply@associatesandrv.in';

  const payload = {
    sender: { name: senderName, email: senderEmail },
    to: Array.isArray(to) ? to : [to],
    subject,
    htmlContent,
    textContent,
  };

  if (replyTo) {
    payload.replyTo = replyTo;
  }

  const response = await fetch(BREVO_ENDPOINT, {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': apiKey,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errMsg = data?.message || `Brevo API error (${response.status})`;
    throw new Error(errMsg);
  }

  return {
    sent: true,
    skipped: false,
    messageId: data?.messageId || '',
  };
}

function wrapEditorialEmail(title, bodyHtml) {
  return `
  <!doctype html>
  <html>
    <body style="margin:0;padding:0;background-color:#F5F1E9;font-family:Georgia, 'Times New Roman', serif;color:#171717;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F5F1E9;padding:32px 16px;">
        <tr>
          <td align="center">
            <table width="620" cellpadding="0" cellspacing="0" style="max-width:620px;width:100%;background-color:#ffffff;border:1px solid #d9d2c5;">
              <tr>
                <td style="background-color:#171717;padding:28px 32px;border-bottom:2px solid #B69A68;">
                  <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#B69A68;font-family:Arial,sans-serif;">
                    RAVINDRA VIKRAM LAW ASSOCIATES · NEW DELHI
                  </div>
                  <h1 style="margin:10px 0 0;font-size:24px;font-weight:normal;color:#F5F1E9;line-height:1.3;">
                    ${escapeHtml(title)}
                  </h1>
                </td>
              </tr>
              <tr>
                <td style="padding:32px;font-family:Arial, Helvetica, sans-serif;font-size:14px;line-height:1.7;color:#171717;">
                  ${bodyHtml}
                </td>
              </tr>
              <tr>
                <td style="background-color:#F5F1E9;padding:20px 32px;border-top:1px solid #d9d2c5;font-family:Arial,sans-serif;font-size:11px;color:#77736C;line-height:1.6;">
                  Chamber No. 87, Patiala House Courts, India Gate, New Delhi – 110001<br/>
                  This communication is informational and does not constitute formal legal representation or create an advocate–client relationship until confirmed in writing.
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;
}

export async function sendContactEnquiryEmails(enquiry) {
  if (!isBrevoConfigured()) {
    return {
      sent: false,
      skipped: true,
      messageId: '',
      error: 'BREVO_API_KEY not configured',
    };
  }

  const recipientEmail = process.env.BREVO_RECIPIENT_EMAIL || 'office@associatesandrv.in';

  const firmBody = `
    <p style="margin-top:0;">A new consultation enquiry has been submitted through the website.</p>
    <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;border:1px solid #e5dfd3;margin:16px 0;">
      <tr style="border-bottom:1px solid #e5dfd3;">
        <td width="160" style="color:#77736C;font-weight:bold;">Name</td>
        <td>${escapeHtml(enquiry.name)}</td>
      </tr>
      <tr style="border-bottom:1px solid #e5dfd3;">
        <td style="color:#77736C;font-weight:bold;">Email</td>
        <td><a href="mailto:${escapeHtml(enquiry.email)}" style="color:#171717;">${escapeHtml(enquiry.email)}</a></td>
      </tr>
      <tr style="border-bottom:1px solid #e5dfd3;">
        <td style="color:#77736C;font-weight:bold;">Phone</td>
        <td>${escapeHtml(enquiry.phone || 'Not provided')}</td>
      </tr>
      <tr style="border-bottom:1px solid #e5dfd3;">
        <td style="color:#77736C;font-weight:bold;">Practice Area</td>
        <td>${escapeHtml(enquiry.practiceArea || 'General Legal Enquiry')}</td>
      </tr>
      <tr>
        <td style="color:#77736C;font-weight:bold;">Subject</td>
        <td>${escapeHtml(enquiry.subject)}</td>
      </tr>
    </table>
    <p style="margin-bottom:6px;color:#77736C;font-weight:bold;">Enquiry Details</p>
    <div style="background-color:#F5F1E9;padding:16px;border-left:3px solid #B69A68;white-space:pre-wrap;">${escapeHtml(enquiry.message)}</div>
  `;

  try {
    const firmResult = await sendBrevoEmail({
      to: { email: recipientEmail, name: 'Ravindra Vikram Law Associates' },
      replyTo: { email: enquiry.email, name: enquiry.name },
      subject: `[Website Enquiry] ${enquiry.subject}  ${enquiry.name}`,
      htmlContent: wrapEditorialEmail('New Consultation Enquiry', firmBody),
      textContent: `New Enquiry from ${enquiry.name} (${enquiry.email}, ${enquiry.phone || 'N/A'})\nPractice Area: ${enquiry.practiceArea}\nSubject: ${enquiry.subject}\n\n${enquiry.message}`,
    });

    // Send polite acknowledgement to the visitor (non-fatal if this secondary mail fails)
    const clientBody = `
      <p style="margin-top:0;">Dear ${escapeHtml(enquiry.name)},</p>
      <p>Thank you for reaching out to <strong>Ravindra Vikram Law Associates</strong>. We have received your enquiry regarding <strong>${escapeHtml(enquiry.subject)}</strong> (${escapeHtml(enquiry.practiceArea)}).</p>
      <p>Our office will review your message and respond at the earliest opportunity during chamber working hours (Monday – Saturday, 10:00 AM – 6:30 PM IST).</p>
      <p style="margin-top:24px;color:#77736C;font-size:12px;">Please avoid sharing confidential or time-sensitive court filings via automated web forms prior to an initial consultation.</p>
      <p style="margin-bottom:0;">Warm regards,<br/><strong>Ravindra Vikram Law Associates</strong><br/>A Delhi Based Full Service Law Firm</p>
    `;

    await sendBrevoEmail({
      to: { email: enquiry.email, name: enquiry.name },
      replyTo: { email: recipientEmail, name: 'Ravindra Vikram Law Associates' },
      subject: `Acknowledgement: ${enquiry.subject} — Ravindra Vikram Law Associates`,
      htmlContent: wrapEditorialEmail('Enquiry Received', clientBody),
      textContent: `Dear ${enquiry.name},\n\nThank you for contacting Ravindra Vikram Law Associates. We have received your enquiry regarding "${enquiry.subject}" and will respond shortly.\n\nWarm regards,\nRavindra Vikram Law Associates, New Delhi`,
    }).catch((ackErr) => {
      console.warn('[Brevo] Client acknowledgement email warning:', ackErr.message);
    });

    return {
      sent: true,
      skipped: false,
      messageId: firmResult.messageId,
      error: '',
    };
  } catch (err) {
    console.error('[Brevo] Contact email failed:', err.message);
    return {
      sent: false,
      skipped: false,
      messageId: '',
      error: err.message,
    };
  }
}
