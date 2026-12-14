import express from 'express';
import { repository } from '../data/repository.js';
import { requireAdmin } from '../middleware/auth.js';
import { getBrevoConfigSummary } from '../services/brevoService.js';
import { getCloudinaryStatus } from '../services/cloudinaryService.js';
import { isMongoConnected } from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const settings = await repository.getSettings();
    res.json(settings);
  } catch (err) {
    next(err);
  }
});

router.put('/', requireAdmin, async (req, res, next) => {
  try {
    const updated = await repository.updateSettings(req.body || {});
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.get('/integrations', requireAdmin, (req, res) => {
  res.json({
    database: {
      provider: isMongoConnected() ? 'MongoDB' : 'Local JSON Store (Fallback)',
      connected: isMongoConnected(),
    },
    brevo: getBrevoConfigSummary(),
    cloudinary: getCloudinaryStatus(),
  });
});

export default router;
