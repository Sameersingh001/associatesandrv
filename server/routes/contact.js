import express from 'express';
import rateLimit from 'express-rate-limit';
import { repository } from '../data/repository.js';
import { sendContactEnquiryEmails } from '../services/brevoService.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many enquiries submitted recently. Please wait a few minutes before trying again.' },
});

function isValidEmail(email = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

router.post('/', contactLimiter, async (req, res, next) => {
  try {
    const { name, email, phone, practiceArea, subject, message, consentAccepted } = req.body || {};

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return res.status(400).json({
        error: 'Please provide your name, email address, subject, and enquiry message.',
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    if (!consentAccepted) {
      return res.status(400).json({
        error: 'Please acknowledge the informational disclaimer before submitting your enquiry.',
      });
    }

    const emailResult = await sendContactEnquiryEmails({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: (phone || '').trim(),
      practiceArea: (practiceArea || 'General Legal Enquiry').trim(),
      subject: subject.trim(),
      message: message.trim(),
    });

    const emailStatus = emailResult.sent
      ? 'sent'
      : emailResult.skipped
      ? 'skipped'
      : 'failed';

    const saved = await repository.createEnquiry({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: (phone || '').trim(),
      practiceArea: (practiceArea || 'General Legal Enquiry').trim(),
      subject: subject.trim(),
      message: message.trim(),
      consentAccepted: Boolean(consentAccepted),
      status: 'new',
      emailStatus,
      emailMessageId: emailResult.messageId || '',
      emailError: emailResult.error || '',
    });

    res.status(201).json({
      success: true,
      enquiry: saved,
      emailDelivery: {
        status: emailStatus,
        messageId: emailResult.messageId || null,
        note:
          emailStatus === 'sent'
            ? 'Confirmation sent via Brevo transactional email.'
            : emailStatus === 'skipped'
            ? 'Enquiry recorded. Configure BREVO_API_KEY in .env to enable automated email delivery.'
            : 'Enquiry recorded, though email dispatch encountered an error.',
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/', requireAdmin, async (req, res, next) => {
  try {
    const items = await repository.listEnquiries();
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id', requireAdmin, async (req, res, next) => {
  try {
    const updated = await repository.updateEnquiry(req.params.id, { status: req.body?.status });
    if (!updated) return res.status(404).json({ error: 'Enquiry not found.' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const deleted = await repository.deleteEnquiry(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Enquiry not found.' });
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

export default router;
