import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { isMongoConnected } from '../config/db.js';
import Article from '../models/Article.js';
import PracticeArea from '../models/PracticeArea.js';
import Enquiry from '../models/Enquiry.js';
import FirmSettings from '../models/FirmSettings.js';
import {
  defaultFirmSettings,
  initialPracticeAreas,
  initialArticles,
} from '../seed/initialData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORE_PATH = path.resolve(__dirname, 'store.json');

function createId() {
  return crypto.randomBytes(12).toString('hex');
}

function readJsonStore() {
  if (!fs.existsSync(STORE_PATH)) {
    const initial = {
      settings: { ...defaultFirmSettings, _id: 'primary' },
      practiceAreas: initialPracticeAreas.map((p) => ({
        ...p,
        _id: createId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })),
      articles: initialArticles.map((a) => ({
        ...a,
        _id: createId(),
        publishedAt: new Date(a.publishedAt).toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })),
      enquiries: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  const raw = fs.readFileSync(STORE_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeJsonStore(data) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

export async function seedDatabaseIfEmpty() {
  if (isMongoConnected()) {
    const existingSettings = await FirmSettings.findOne({ key: 'primary' });
    if (!existingSettings) {
      await FirmSettings.create(defaultFirmSettings);
    } else {
      await FirmSettings.updateOne(
        { key: 'primary' },
        {
          $set: {
            firmName: defaultFirmSettings.firmName,
            aboutIntro: defaultFirmSettings.aboutIntro,
            privacyPolicyHtml: defaultFirmSettings.privacyPolicyHtml,
            disclaimerHtml: defaultFirmSettings.disclaimerHtml,
            seoDefault: defaultFirmSettings.seoDefault,
            socialLinks: defaultFirmSettings.socialLinks,
          },
        }
      );
    }

    const practiceCount = await PracticeArea.countDocuments();
    if (practiceCount === 0) {
      await PracticeArea.insertMany(initialPracticeAreas);
    }

    const articleCount = await Article.countDocuments();
    if (articleCount === 0) {
      await Article.insertMany(initialArticles);
    }
    console.log('[Seed] MongoDB verified and ready.');
  } else {
    readJsonStore();
    console.log('[Seed] Local JSON store ready at server/data/store.json');
  }
}

export const repository = {
  // ---- ARTICLES ----
  async listArticles({ search, category, featured, year, month, status = 'published', page = 1, limit = 9 } = {}) {
    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(50, Math.max(1, Number(limit) || 9));

    if (isMongoConnected()) {
      const query = {};
      if (status && status !== 'all') query.status = status;
      if (category && category !== 'All') query.category = category;
      if (featured === 'true' || featured === true) query.featured = true;
      if (search) {
        const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        query.$or = [{ title: regex }, { excerpt: regex }, { content: regex }, { category: regex }, { tags: regex }];
      }
      if (year) {
        const y = Number(year);
        const start = month ? new Date(y, Number(month) - 1, 1) : new Date(y, 0, 1);
        const end = month ? new Date(y, Number(month), 1) : new Date(y + 1, 0, 1);
        query.publishedAt = { $gte: start, $lt: end };
      }

      const total = await Article.countDocuments(query);
      const items = await Article.find(query)
        .sort({ publishedAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean();

      return { items, total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) || 1 };
    }

    const store = readJsonStore();
    let items = [...store.articles];

    if (status && status !== 'all') {
      items = items.filter((a) => a.status === status);
    }
    if (category && category !== 'All') {
      items = items.filter((a) => a.category === category);
    }
    if (featured === 'true' || featured === true) {
      items = items.filter((a) => Boolean(a.featured));
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.content.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q) ||
          (a.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    }
    if (year) {
      const y = Number(year);
      items = items.filter((a) => {
        const d = new Date(a.publishedAt);
        if (d.getFullYear() !== y) return false;
        if (month && d.getMonth() + 1 !== Number(month)) return false;
        return true;
      });
    }

    items.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    const total = items.length;
    const paged = items.slice((pageNum - 1) * limitNum, pageNum * limitNum);
    return { items: paged, total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) || 1 };
  },

  async getArticlesMeta() {
    let articles;
    if (isMongoConnected()) {
      articles = await Article.find({ status: 'published' }).select('category publishedAt tags').lean();
    } else {
      articles = readJsonStore().articles.filter((a) => a.status === 'published');
    }

    const categoryMap = {};
    const archiveMap = {};
    const tagSet = new Set();

    for (const a of articles) {
      categoryMap[a.category] = (categoryMap[a.category] || 0) + 1;
      const d = new Date(a.publishedAt);
      const y = d.getFullYear();
      archiveMap[y] = (archiveMap[y] || 0) + 1;
      (a.tags || []).forEach((t) => tagSet.add(t));
    }

    return {
      categories: Object.entries(categoryMap).map(([name, count]) => ({ name, count })),
      archives: Object.entries(archiveMap)
        .map(([year, count]) => ({ year: Number(year), count }))
        .sort((a, b) => b.year - a.year),
      tags: Array.from(tagSet).sort(),
      totalPublished: articles.length,
    };
  },

  async getArticleBySlug(slug) {
    if (isMongoConnected()) {
      const article = await Article.findOne({ slug }).lean();
      if (!article) return null;
      const related = await Article.find({
        status: 'published',
        _id: { $ne: article._id },
        category: article.category,
      })
        .sort({ publishedAt: -1 })
        .limit(3)
        .lean();
      return { article, related };
    }

    const store = readJsonStore();
    const article = store.articles.find((a) => a.slug === slug);
    if (!article) return null;
    const related = store.articles
      .filter((a) => a.status === 'published' && a._id !== article._id && a.category === article.category)
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
      .slice(0, 3);
    return { article, related };
  },

  async createArticle(payload) {
    if (isMongoConnected()) {
      const doc = await Article.create(payload);
      return doc.toObject();
    }
    const store = readJsonStore();
    if (store.articles.some((a) => a.slug === payload.slug)) {
      throw new Error('An article with this slug already exists.');
    }
    const now = new Date().toISOString();
    const created = {
      ...payload,
      _id: createId(),
      publishedAt: payload.publishedAt ? new Date(payload.publishedAt).toISOString() : now,
      createdAt: now,
      updatedAt: now,
    };
    store.articles.unshift(created);
    writeJsonStore(store);
    return created;
  },

  async updateArticle(id, payload) {
    if (isMongoConnected()) {
      const updated = await Article.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
      return updated;
    }
    const store = readJsonStore();
    const idx = store.articles.findIndex((a) => a._id === id);
    if (idx === -1) return null;
    store.articles[idx] = {
      ...store.articles[idx],
      ...payload,
      updatedAt: new Date().toISOString(),
    };
    writeJsonStore(store);
    return store.articles[idx];
  },

  async deleteArticle(id) {
    if (isMongoConnected()) {
      return Article.findByIdAndDelete(id).lean();
    }
    const store = readJsonStore();
    const idx = store.articles.findIndex((a) => a._id === id);
    if (idx === -1) return null;
    const [removed] = store.articles.splice(idx, 1);
    writeJsonStore(store);
    return removed;
  },

  // ---- PRACTICE AREAS ----
  async listPracticeAreas({ includeUnpublished = false } = {}) {
    if (isMongoConnected()) {
      const query = includeUnpublished ? {} : { published: true };
      return PracticeArea.find(query).sort({ order: 1, title: 1 }).lean();
    }
    const store = readJsonStore();
    let list = [...store.practiceAreas];
    if (!includeUnpublished) list = list.filter((p) => p.published);
    return list.sort((a, b) => (a.order || 0) - (b.order || 0));
  },

  async getPracticeAreaBySlug(slug) {
    if (isMongoConnected()) {
      const area = await PracticeArea.findOne({ slug }).lean();
      if (!area) return null;
      const relatedArticles = await Article.find({ status: 'published', category: area.title })
        .sort({ publishedAt: -1 })
        .limit(4)
        .lean();
      return { area, relatedArticles };
    }
    const store = readJsonStore();
    const area = store.practiceAreas.find((p) => p.slug === slug);
    if (!area) return null;
    const relatedArticles = store.articles
      .filter((a) => a.status === 'published' && a.category === area.title)
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
      .slice(0, 4);
    return { area, relatedArticles };
  },

  async createPracticeArea(payload) {
    if (isMongoConnected()) {
      const doc = await PracticeArea.create(payload);
      return doc.toObject();
    }
    const store = readJsonStore();
    const now = new Date().toISOString();
    const created = { ...payload, _id: createId(), createdAt: now, updatedAt: now };
    store.practiceAreas.push(created);
    writeJsonStore(store);
    return created;
  },

  async updatePracticeArea(id, payload) {
    if (isMongoConnected()) {
      return PracticeArea.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).lean();
    }
    const store = readJsonStore();
    const idx = store.practiceAreas.findIndex((p) => p._id === id);
    if (idx === -1) return null;
    store.practiceAreas[idx] = { ...store.practiceAreas[idx], ...payload, updatedAt: new Date().toISOString() };
    writeJsonStore(store);
    return store.practiceAreas[idx];
  },

  async deletePracticeArea(id) {
    if (isMongoConnected()) {
      return PracticeArea.findByIdAndDelete(id).lean();
    }
    const store = readJsonStore();
    const idx = store.practiceAreas.findIndex((p) => p._id === id);
    if (idx === -1) return null;
    const [removed] = store.practiceAreas.splice(idx, 1);
    writeJsonStore(store);
    return removed;
  },

  // ---- ENQUIRIES ----
  async createEnquiry(payload) {
    if (isMongoConnected()) {
      const doc = await Enquiry.create(payload);
      return doc.toObject();
    }
    const store = readJsonStore();
    const now = new Date().toISOString();
    const created = { ...payload, _id: createId(), createdAt: now, updatedAt: now };
    store.enquiries.unshift(created);
    writeJsonStore(store);
    return created;
  },

  async listEnquiries() {
    if (isMongoConnected()) {
      return Enquiry.find().sort({ createdAt: -1 }).lean();
    }
    return [...readJsonStore().enquiries].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  async updateEnquiry(id, payload) {
    if (isMongoConnected()) {
      return Enquiry.findByIdAndUpdate(id, payload, { new: true }).lean();
    }
    const store = readJsonStore();
    const idx = store.enquiries.findIndex((e) => e._id === id);
    if (idx === -1) return null;
    store.enquiries[idx] = { ...store.enquiries[idx], ...payload, updatedAt: new Date().toISOString() };
    writeJsonStore(store);
    return store.enquiries[idx];
  },

  async deleteEnquiry(id) {
    if (isMongoConnected()) {
      return Enquiry.findByIdAndDelete(id).lean();
    }
    const store = readJsonStore();
    const idx = store.enquiries.findIndex((e) => e._id === id);
    if (idx === -1) return null;
    const [removed] = store.enquiries.splice(idx, 1);
    writeJsonStore(store);
    return removed;
  },

  // ---- SETTINGS ----
  async getSettings() {
    if (isMongoConnected()) {
      let settings = await FirmSettings.findOne({ key: 'primary' }).lean();
      if (!settings) {
        settings = (await FirmSettings.create(defaultFirmSettings)).toObject();
      }
      return settings;
    }
    return readJsonStore().settings;
  },

  async updateSettings(payload) {
    if (isMongoConnected()) {
      return FirmSettings.findOneAndUpdate({ key: 'primary' }, { $set: payload }, { new: true, upsert: true }).lean();
    }
    const store = readJsonStore();
    store.settings = { ...store.settings, ...payload, updatedAt: new Date().toISOString() };
    writeJsonStore(store);
    return store.settings;
  },
};
