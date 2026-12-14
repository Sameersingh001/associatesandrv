import express from 'express';
import multer from 'multer';
import { requireAdmin } from '../middleware/auth.js';
import {
  uploadImageAsset,
  deleteImageAsset,
  getCloudinaryStatus,
} from '../services/cloudinaryService.js';

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, WebP, or AVIF images up to 5MB are allowed.'));
    }
  },
});

router.get('/status', requireAdmin, (req, res) => {
  res.json(getCloudinaryStatus());
});

router.post('/image', requireAdmin, upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please select an image file to upload.' });
    }
    const folder = req.body?.folder;
    const uploaded = await uploadImageAsset(
      req.file.buffer,
      req.file.originalname,
      req.file.mimetype,
      folder
    );
    res.status(201).json(uploaded);
  } catch (err) {
    next(err);
  }
});

router.delete('/image', requireAdmin, async (req, res, next) => {
  try {
    const { publicId } = req.body || {};
    if (!publicId) {
      return res.status(400).json({ error: 'publicId is required.' });
    }
    const result = await deleteImageAsset(publicId);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
