import express from 'express';
import jwt from 'jsonwebtoken';
import { getJwtSecret, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@associatesandrv.in').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'RVSAdmin@2026';

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  if (email.trim().toLowerCase() !== adminEmail || password !== adminPassword) {
    return res.status(401).json({ error: 'Invalid administrator credentials.' });
  }

  const token = jwt.sign({ email: adminEmail, role: 'admin' }, getJwtSecret(), {
    expiresIn: '7d',
  });

  return res.json({
    token,
    admin: { email: adminEmail, name: 'Firm Administrator' },
  });
});

router.get('/me', requireAdmin, (req, res) => {
  res.json({ admin: { email: req.admin.email, role: req.admin.role } });
});

export default router;
