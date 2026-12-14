import express from 'express';
import { repository } from '../data/repository.js';

const router = express.Router();

router.get('/sitemap.xml', async (req, res, next) => {
  try {
    const baseUrl = (process.env.SITE_URL || 'https://associatesandrv.in').replace(/\/$/, '');
    const [articlesRes] = await Promise.all([
      repository.listArticles({ status: 'published', limit: 100 }),
    ]);

    const staticPaths = [
      '/',
      '/about-us/',
      '/insights/',
      '/internship/',
      '/contact-us/',
      '/privacy-policy/',
      '/disclaimer/',
    ];

    const urls = [
      ...staticPaths.map((p) => `${baseUrl}${p}`),
      ...articlesRes.items.map((a) => `${baseUrl}/insights/${a.slug}/`),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (loc) => `  <url>
    <loc>${loc}</loc>
    <changefreq>weekly</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    next(err);
  }
});

router.get('/robots.txt', (req, res) => {
  const baseUrl = (process.env.SITE_URL || 'https://associatesandrv.in').replace(/\/$/, '');
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${baseUrl}/sitemap.xml\n`);
});

export default router;
