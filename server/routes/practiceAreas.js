import express from 'express';
import { repository } from '../data/repository.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const includeUnpublished = req.query.all === 'true';
    const items = await repository.listPracticeAreas({ includeUnpublished });
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const data = await repository.getPracticeAreaBySlug(req.params.slug);
    if (!data) return res.status(404).json({ error: 'Practice area not found.' });
    res.json(data);
  } catch (err) {
    next(err);
  }
});

router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.title || !body.slug || !body.shortDescription || !body.overview) {
      return res.status(400).json({ error: 'Title, slug, shortDescription, and overview are required.' });
    }
    const created = await repository.createPracticeArea(body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    const updated = await repository.updatePracticeArea(req.params.id, req.body || {});
    if (!updated) return res.status(404).json({ error: 'Practice area not found.' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const deleted = await repository.deletePracticeArea(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Practice area not found.' });
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;
