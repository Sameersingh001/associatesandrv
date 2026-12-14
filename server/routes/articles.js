import express from 'express';
import { repository } from '../data/repository.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

function slugify(text = '') {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function estimateReadingTime(content = '') {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

router.get('/', async (req, res, next) => {
  try {
    const { search, category, featured, year, month, page, limit, status } = req.query;
    const result = await repository.listArticles({
      search,
      category,
      featured,
      year,
      month,
      status: status || 'published',
      page,
      limit,
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.get('/meta', async (req, res, next) => {
  try {
    const meta = await repository.getArticlesMeta();
    res.json(meta);
  } catch (err) {
    next(err);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const data = await repository.getArticleBySlug(req.params.slug);
    if (!data) {
      return res.status(404).json({ error: 'Article not found.' });
    }
    res.json(data);
  } catch (err) {
    next(err);
  }
});

router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const body = req.body || {};
    if (!body.title || !body.category || !body.excerpt || !body.content) {
      return res.status(400).json({ error: 'Title, category, excerpt, and content are required.' });
    }

    const payload = {
      title: body.title.trim(),
      slug: body.slug ? slugify(body.slug) : slugify(body.title),
      category: body.category.trim(),
      excerpt: body.excerpt.trim(),
      content: body.content,
      featuredImage: body.featuredImage?.url
        ? body.featuredImage
        : { url: '/images/insights-column.jpg', publicId: '', alt: body.title.trim() },
      author: {
        name: body.author?.name || 'Adv. Ravindra Vikram',
        role: body.author?.role || 'Managing Advocate',
      },
      publishedAt: body.publishedAt || new Date().toISOString(),
      readingTime: Number(body.readingTime) || estimateReadingTime(body.content),
      featured: Boolean(body.featured),
      tags: Array.isArray(body.tags)
        ? body.tags
        : String(body.tags || '')
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean),
      status: body.status === 'draft' ? 'draft' : 'published',
      legalReviewNote: body.legalReviewNote || '',
      seo: body.seo || {},
    };

    const created = await repository.createArticle(payload);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const update = { ...body };
    if (update.slug) update.slug = slugify(update.slug);
    if (update.content && !update.readingTime) {
      update.readingTime = estimateReadingTime(update.content);
    }
    if (typeof update.tags === 'string') {
      update.tags = update.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
    }

    const updated = await repository.updateArticle(req.params.id, update);
    if (!updated) return res.status(404).json({ error: 'Article not found.' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const deleted = await repository.deleteArticle(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Article not found.' });
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

export default router;
