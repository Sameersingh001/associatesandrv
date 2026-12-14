import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Mail,
  Settings,
  Upload,
  Trash2,
  Edit3,
  LogOut,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Image as ImageIcon,
  Plus,
  ArrowLeft,
  ExternalLink,
  Search,
  Send,
  Save,
} from 'lucide-react';
import { api, getAdminToken, setAdminToken } from '../lib/api';
import { useSEO } from '../lib/useSEO';
import { formatDate } from '../components/ArticleCard';
import RichTextEditor from '../components/RichTextEditor';

const blogCategories = [
  'Corporate & Commercial Law',
  'Family & Matrimonial Law',
  'Arbitration & Dispute Resolution',
  'Constitutional Law',
  'Intellectual Property Rights',
  'Cyber & Data Privacy Law',
  'Civil & Criminal Law',
  'Environmental Law',
  'Legal Commentary',
];

const emptyArticle = {
  title: '',
  slug: '',
  category: 'Corporate & Commercial Law',
  excerpt: '',
  content: '',
  featuredImage: { url: '/images/insights-column.jpg', publicId: '', alt: '' },
  author: { name: 'Adv. Ravindra Vikram', role: 'Managing Advocate' },
  readingTime: 5,
  featured: false,
  tags: '',
  status: 'published',
  legalReviewNote: '',
  seo: { metaTitle: '', metaDescription: '' },
};

export default function AdminPage({ onRefreshPublicData }) {
  useSEO({ title: 'Admin CMS & Blog Posting Portal' });

  const [authed, setAuthed] = useState(Boolean(getAdminToken()));
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('articles');
  const [integrations, setIntegrations] = useState(null);
  const [articles, setArticles] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [settingsForm, setSettingsForm] = useState(null);
  const [toast, setToast] = useState('');

  // Blog workspace view: 'list' | 'compose'
  const [blogView, setBlogView] = useState('list');
  const [articleFilter, setArticleFilter] = useState('all');
  const [articleSearch, setArticleSearch] = useState('');
  const [editingArticleId, setEditingArticleId] = useState(null);
  const [articleForm, setArticleForm] = useState(emptyArticle);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingArticle, setSavingArticle] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4500);
  };

  const loadAdminData = async () => {
    try {
      const [intRes, artRes, enqRes, setRes] = await Promise.all([
        api.getIntegrationsStatus(),
        api.getArticles({ status: 'all', limit: 50 }),
        api.getEnquiries(),
        api.getSettings(),
      ]);
      setIntegrations(intRes);
      setArticles(artRes.items || []);
      setEnquiries(enqRes.items || []);
      setSettingsForm(setRes);
    } catch (err) {
      if (err.message.toLowerCase().includes('session') || err.message.toLowerCase().includes('auth')) {
        setAdminToken(null);
        setAuthed(false);
      }
    }
  };

  useEffect(() => {
    if (authed) {
      loadAdminData();
    }
  }, [authed]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      const res = await api.login(loginForm.email, loginForm.password);
      setAdminToken(res.token);
      setAuthed(true);
    } catch (err) {
      setLoginError(err.message || 'Sign in failed.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setAdminToken(null);
    setAuthed(false);
  };

  const handleBlogImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const uploaded = await api.uploadImage(file);
      setArticleForm((prev) => ({
        ...prev,
        featuredImage: {
          url: uploaded.url,
          publicId: uploaded.publicId || '',
          alt: prev.featuredImage?.alt || prev.title || 'Legal insight featured image',
        },
      }));
      showToast(
        uploaded.provider === 'cloudinary'
          ? 'Cover image uploaded to Cloudinary CDN.'
          : 'Cover image uploaded via local fallback.'
      );
    } catch (err) {
      showToast(`Upload failed: ${err.message}`);
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  const submitArticleWithStatus = async (targetStatus) => {
    if (!articleForm.title?.trim() || !articleForm.excerpt?.trim() || !articleForm.content?.trim()) {
      showToast('Please enter an article title, short summary, and article body.');
      return;
    }

    setSavingArticle(true);
    try {
      const payload = {
        ...articleForm,
        status: targetStatus,
        tags:
          typeof articleForm.tags === 'string'
            ? articleForm.tags
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean)
            : articleForm.tags,
      };
      if (editingArticleId) {
        await api.updateArticle(editingArticleId, payload);
        showToast(targetStatus === 'published' ? 'Article updated and published.' : 'Draft saved.');
      } else {
        await api.createArticle(payload);
        showToast(targetStatus === 'published' ? 'New article published live!' : 'Article saved as draft.');
      }
      setEditingArticleId(null);
      setArticleForm(emptyArticle);
      setBlogView('list');
      await loadAdminData();
      onRefreshPublicData?.();
    } catch (err) {
      showToast(`Error: ${err.message}`);
    } finally {
      setSavingArticle(false);
    }
  };

  const handleStartNewArticle = () => {
    setEditingArticleId(null);
    setArticleForm(emptyArticle);
    setBlogView('compose');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditArticle = (art) => {
    setEditingArticleId(art._id);
    setArticleForm({
      ...art,
      tags: Array.isArray(art.tags) ? art.tags.join(', ') : art.tags || '',
      featuredImage: art.featuredImage || { url: '', publicId: '', alt: '' },
      author: art.author || { name: 'Adv. Ravindra Vikram', role: 'Managing Advocate' },
      seo: art.seo || { metaTitle: '', metaDescription: '' },
    });
    setBlogView('compose');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteArticle = async (id) => {
    if (!window.confirm('Delete this article permanently?')) return;
    try {
      await api.deleteArticle(id);
      showToast('Article deleted.');
      await loadAdminData();
    } catch (err) {
      showToast(err.message);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      await api.updateSettings(settingsForm);
      showToast('Firm settings & legal pages saved.');
      await loadAdminData();
      onRefreshPublicData?.();
    } catch (err) {
      showToast(err.message);
    }
  };

  const filteredArticles = articles.filter((art) => {
    if (articleFilter !== 'all' && art.status !== articleFilter) return false;
    if (articleSearch.trim()) {
      const q = articleSearch.toLowerCase();
      return (
        art.title?.toLowerCase().includes(q) ||
        art.category?.toLowerCase().includes(q) ||
        art.author?.name?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (!authed) {
    return (
      <div className="pt-28 sm:pt-32 pb-24 bg-[#F8FAFC] min-h-screen px-5">
        <div className="mx-auto max-w-md border border-[#0B1F42]/20 bg-white p-7 sm:p-10 space-y-6 shadow-sm">
          <div className="flex items-center gap-3.5">
            <img
              src="/images/arastu-circle-mark.png"
              alt="Ravindra Vikram Law Associates"
              className="h-12 w-12 rounded-full object-contain border border-[#0B1F42]/15"
            />
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0369A1]">
                Ravindra Vikram Law Associates
              </span>
              <h1 className="font-serif text-3xl font-semibold text-[#0B1F42]">
                Admin &amp; Blog CMS
              </h1>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#334155] text-justify">
            Sign in to write and publish legal blogs using the visual editor (with Cloudinary image
            uploads), review Brevo contact enquiries, and manage firm settings.
          </p>

          {loginError && (
            <div className="border border-red-700/30 bg-red-50 p-3 text-xs text-red-800">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#334155] mb-1">
                Admin Email
              </label>
              <input
                required
                type="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                placeholder="Enter your email"
                className="w-full border border-[#0B1F42]/25 px-3.5 py-2.5 text-sm text-[#0B1F42] focus:border-[#0B1F42] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#334155] mb-1">
                Password
              </label>
              <input
                required
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                placeholder="Enter your password"
                className="w-full border border-[#0B1F42]/25 px-3.5 py-2.5 text-sm text-[#0B1F42] focus:border-[#0B1F42] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-[#0B1F42] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#0284C7] transition-colors"
            >
              {loggingIn ? 'Signing In...' : 'Sign In to Admin Portal'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'articles', label: `Blog Writing (${articles.length})`, icon: FileText },
    { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: Mail },
    { id: 'settings', label: 'Firm & Legal Settings', icon: Settings },
  ];

  return (
    <div className="pt-20 sm:pt-24 pb-20 bg-[#F8FAFC] min-h-screen">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Top Bar */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-[#0B1F42]/15 pb-6">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0369A1]">
              Content Management System
            </span>
            <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F42]">
              Ravindra Vikram Law Associates · Blog &amp; Admin Portal
            </h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 self-start border border-[#0B1F42]/25 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B1F42] hover:bg-[#0B1F42] hover:text-white transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>

        {/* Integration Status Bar */}
        {integrations && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="border border-[#0B1F42]/15 bg-white p-4 flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#475569]">
                  Database
                </span>
                <span className="font-semibold text-[#0B1F42]">
                  {integrations.database.provider}
                </span>
              </div>
              {integrations.database.connected ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              )}
            </div>

            <div className="border border-[#0B1F42]/15 bg-white p-4 flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#475569]">
                  Brevo Email
                </span>
                <span className="font-semibold text-[#0B1F42]">
                  {integrations.brevo.configured
                    ? `Active → ${integrations.brevo.recipientEmail}`
                    : 'Not Configured (Set BREVO_API_KEY in .env)'}
                </span>
              </div>
              {integrations.brevo.configured ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              )}
            </div>

            <div className="border border-[#0B1F42]/15 bg-white p-4 flex items-center justify-between">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#475569]">
                  Cloudinary Media
                </span>
                <span className="font-semibold text-[#0B1F42]">
                  {integrations.cloudinary.configured
                    ? `Connected (${integrations.cloudinary.cloudName})`
                    : 'Local Fallback (Set CLOUDINARY_* in .env)'}
                </span>
              </div>
              {integrations.cloudinary.configured ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-600" />
              )}
            </div>
          </div>
        )}

        {toast && (
          <div className="mt-5 border-l-4 border-[#0284C7] bg-[#0B1F42] px-5 py-3 text-xs font-medium text-white">
            {toast}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-7 flex flex-wrap gap-2 border-b border-[#0B1F42]/15 pb-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors ${
                  active
                    ? 'bg-[#0B1F42] text-white border-[#0B1F42]'
                    : 'border-[#0B1F42]/20 bg-white text-[#334155] hover:text-[#0B1F42]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: EASY BLOG WRITING & MANAGEMENT */}
        {activeTab === 'articles' && blogView === 'list' && (
          <div className="mt-8 space-y-6">
            {/* List Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-[#0B1F42]/15 p-5">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="relative flex-1 min-w-[220px] max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#475569]" />
                  <input
                    type="text"
                    value={articleSearch}
                    onChange={(e) => setArticleSearch(e.target.value)}
                    placeholder="Search articles by title, category, author..."
                    className="w-full border border-[#0B1F42]/20 pl-9 pr-3 py-2 text-sm text-[#0B1F42] focus:border-[#0B1F42] focus:outline-none"
                  />
                </div>
                <div className="flex border border-[#0B1F42]/20">
                  {['all', 'published', 'draft'].map((statusKey) => (
                    <button
                      key={statusKey}
                      type="button"
                      onClick={() => setArticleFilter(statusKey)}
                      className={`px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] ${
                        articleFilter === statusKey
                          ? 'bg-[#0B1F42] text-white'
                          : 'bg-white text-[#334155] hover:bg-[#EEF2F7]'
                      }`}
                    >
                      {statusKey}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartNewArticle}
                className="inline-flex items-center justify-center gap-2 bg-[#0B1F42] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#0284C7] transition-colors rounded-sm"
              >
                <Plus className="h-4 w-4" />
                Write New Article
              </button>
            </div>

            {/* Clean Articles Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredArticles.map((art) => (
                <div
                  key={art._id}
                  className="border border-[#0B1F42]/15 bg-white flex flex-col justify-between shadow-sm hover:border-[#0284C7] transition-colors"
                >
                  <div>
                    <div className="relative h-40 w-full bg-[#EEF2F7] overflow-hidden">
                      <img
                        src={art.featuredImage?.url || '/images/insights-column.jpg'}
                        alt={art.title}
                        className="h-full w-full object-cover"
                      />
                      <span
                        className={`absolute top-3 right-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          art.status === 'published'
                            ? 'bg-emerald-700 text-white'
                            : 'bg-amber-600 text-white'
                        }`}
                      >
                        {art.status}
                      </span>
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em]">
                        <span className="text-[#0369A1]">{art.category}</span>
                        <span className="text-[#475569]">{formatDate(art.publishedAt)}</span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-[#0B1F42] line-clamp-2">
                        {art.title}
                      </h3>
                      <p className="text-xs text-[#334155] line-clamp-2 text-justify">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#0B1F42]/10 bg-[#F8FAFC] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleEditArticle(art)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0B1F42] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#0284C7] transition-colors"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </button>

                    <div className="flex items-center gap-2">
                      {art.status === 'published' && (
                        <Link
                          to={`/insights/${art.slug}/`}
                          target="_blank"
                          className="p-1.5 border border-[#0B1F42]/20 bg-white text-[#0B1F42] hover:border-[#0284C7] hover:text-[#0284C7]"
                          title="View Published Article"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteArticle(art._id)}
                        className="p-1.5 border border-red-200 bg-white text-red-700 hover:bg-red-700 hover:text-white"
                        title="Delete Article"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 1: COMPOSER VIEW */}
        {activeTab === 'articles' && blogView === 'compose' && (
          <div className="mt-8 space-y-6">
            {/* Sticky Composer Action Header */}
            <div className="bg-white border border-[#0B1F42]/15 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 sticky top-20 z-20 shadow-sm">
              <button
                type="button"
                onClick={() => {
                  setBlogView('list');
                  setEditingArticleId(null);
                }}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#334155] hover:text-[#0B1F42]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to All Articles
              </button>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={savingArticle}
                  onClick={() => submitArticleWithStatus('draft')}
                  className="inline-flex items-center gap-2 border border-[#0B1F42]/30 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B1F42] hover:bg-[#EEF2F7] disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save Draft
                </button>
                <button
                  type="button"
                  disabled={savingArticle}
                  onClick={() => submitArticleWithStatus('published')}
                  className="inline-flex items-center gap-2 bg-[#0B1F42] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#0284C7] disabled:opacity-50"
                >
                  {savingArticle ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                  {editingArticleId ? 'Update & Publish' : 'Publish Article'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              {/* Left 8 Columns: Main Visual Writing Surface */}
              <div className="lg:col-span-8 space-y-5">
                <div className="border border-[#0B1F42]/15 bg-white p-6 space-y-5 shadow-sm">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0369A1] mb-1.5">
                      Article Headline *
                    </label>
                    <input
                      required
                      type="text"
                      value={articleForm.title}
                      onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                      placeholder="Enter a clear, authoritative legal headline..."
                      className="w-full border border-[#0B1F42]/20 px-4 py-3 font-serif text-2xl sm:text-3xl font-semibold text-[#0B1F42] placeholder:text-[#94A3B8] focus:border-[#0B1F42] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0369A1] mb-1.5">
                      Short Summary / Excerpt *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={articleForm.excerpt}
                      onChange={(e) => setArticleForm({ ...articleForm, excerpt: e.target.value })}
                      placeholder="1–2 sentence overview shown on blog cards and article introduction..."
                      className="w-full border border-[#0B1F42]/20 px-4 py-2.5 text-sm text-[#334155] focus:border-[#0B1F42] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0369A1] mb-1.5">
                      Article Content *
                    </label>
                    <RichTextEditor
                      value={articleForm.content}
                      onChange={(html) => setArticleForm((prev) => ({ ...prev, content: html }))}
                      onStatsChange={({ readingTime }) =>
                        setArticleForm((prev) =>
                          prev.readingTime === readingTime ? prev : { ...prev, readingTime }
                        )
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Right 4 Columns: Cover Image & Metadata */}
              <div className="lg:col-span-4 space-y-5">
                {/* Cloudinary Cover Image Card */}
                <div className="border border-[#0B1F42]/15 bg-white p-5 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#0B1F42]">
                      <ImageIcon className="h-4 w-4 text-[#0369A1]" />
                      Cover Image (Cloudinary)
                    </span>
                    <label className="cursor-pointer inline-flex items-center gap-1.5 bg-[#0B1F42] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#0284C7]">
                      {uploadingImage ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5" />
                      )}
                      {uploadingImage ? 'Uploading...' : 'Upload'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleBlogImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {articleForm.featuredImage?.url && (
                    <img
                      src={articleForm.featuredImage.url}
                      alt="Cover preview"
                      className="h-40 w-full object-cover border border-[#0B1F42]/15"
                    />
                  )}

                  <input
                    type="text"
                    value={articleForm.featuredImage?.url || ''}
                    onChange={(e) =>
                      setArticleForm({
                        ...articleForm,
                        featuredImage: { ...articleForm.featuredImage, url: e.target.value },
                      })
                    }
                    placeholder="Cloudinary or image URL"
                    className="w-full border border-[#0B1F42]/20 px-3 py-2 text-xs text-[#0B1F42]"
                  />
                  <input
                    type="text"
                    value={articleForm.featuredImage?.alt || ''}
                    onChange={(e) =>
                      setArticleForm({
                        ...articleForm,
                        featuredImage: { ...articleForm.featuredImage, alt: e.target.value },
                      })
                    }
                    placeholder="Alt text for accessibility & SEO"
                    className="w-full border border-[#0B1F42]/20 px-3 py-2 text-xs text-[#0B1F42]"
                  />
                </div>

                {/* Publishing Details Card */}
                <div className="border border-[#0B1F42]/15 bg-white p-5 space-y-4 shadow-sm">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1F42] border-b border-[#0B1F42]/10 pb-2.5">
                    Publishing Details
                  </h3>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                      Category *
                    </label>
                    <select
                      value={articleForm.category}
                      onChange={(e) => setArticleForm({ ...articleForm, category: e.target.value })}
                      className="w-full border border-[#0B1F42]/25 px-3 py-2 text-sm text-[#0B1F42]"
                    >
                      {blogCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                      Author Name
                    </label>
                    <input
                      type="text"
                      value={articleForm.author?.name || ''}
                      onChange={(e) =>
                        setArticleForm({
                          ...articleForm,
                          author: { ...articleForm.author, name: e.target.value },
                        })
                      }
                      className="w-full border border-[#0B1F42]/25 px-3 py-2 text-sm text-[#0B1F42]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                      Author Role / Title
                    </label>
                    <input
                      type="text"
                      value={articleForm.author?.role || ''}
                      onChange={(e) =>
                        setArticleForm({
                          ...articleForm,
                          author: { ...articleForm.author, role: e.target.value },
                        })
                      }
                      className="w-full border border-[#0B1F42]/25 px-3 py-2 text-sm text-[#0B1F42]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                      Tags (comma separated)
                    </label>
                    <input
                      type="text"
                      value={articleForm.tags}
                      onChange={(e) => setArticleForm({ ...articleForm, tags: e.target.value })}
                      placeholder="e.g. Companies Act, OPC, Startups"
                      className="w-full border border-[#0B1F42]/25 px-3 py-2 text-sm text-[#0B1F42]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                      Custom URL Slug (optional)
                    </label>
                    <input
                      type="text"
                      value={articleForm.slug}
                      onChange={(e) => setArticleForm({ ...articleForm, slug: e.target.value })}
                      placeholder="auto-generated-from-title"
                      className="w-full border border-[#0B1F42]/25 px-3 py-2 text-xs text-[#0B1F42]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                      Legal Currency Note (optional)
                    </label>
                    <input
                      type="text"
                      value={articleForm.legalReviewNote || ''}
                      onChange={(e) =>
                        setArticleForm({ ...articleForm, legalReviewNote: e.target.value })
                      }
                      placeholder="e.g. Updated per BNS 2023"
                      className="w-full border border-[#0B1F42]/25 px-3 py-2 text-xs text-[#0B1F42]"
                    />
                  </div>

                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[#0B1F42] pt-1">
                    <input
                      type="checkbox"
                      checked={Boolean(articleForm.featured)}
                      onChange={(e) =>
                        setArticleForm({ ...articleForm, featured: e.target.checked })
                      }
                    />
                    Feature on Insights Spotlight
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="mt-8 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1F42]">
              Consultation Enquiries ({enquiries.length})
            </h2>
            {enquiries.length === 0 ? (
              <div className="border border-[#0B1F42]/15 bg-white p-8 text-sm text-[#334155]">
                No contact enquiries received yet.
              </div>
            ) : (
              enquiries.map((enq) => (
                <div
                  key={enq._id}
                  className="border border-[#0B1F42]/15 bg-white p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#0B1F42]">
                        {enq.subject}
                      </h3>
                      <p className="text-xs text-[#475569]">
                        {enq.name} · {enq.email} {enq.phone ? `· ${enq.phone}` : ''} ·{' '}
                        <span className="text-[#0369A1] font-semibold">{enq.practiceArea}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span
                        className={`px-2.5 py-1 font-semibold uppercase tracking-[0.14em] text-[10px] border ${
                          enq.emailStatus === 'sent'
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-amber-300 bg-amber-50 text-amber-800'
                        }`}
                      >
                        Brevo: {enq.emailStatus}
                      </span>
                      <select
                        value={enq.status}
                        onChange={async (e) => {
                          await api.updateEnquiryStatus(enq._id, e.target.value);
                          loadAdminData();
                        }}
                        className="border border-[#0B1F42]/25 px-2.5 py-1 text-xs text-[#0B1F42]"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="responded">Responded</option>
                        <option value="archived">Archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={async () => {
                          await api.deleteEnquiry(enq._id);
                          loadAdminData();
                        }}
                        className="p-1.5 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-[#1E293B] bg-[#EEF2F7] p-4 border-l-3 border-[#0284C7] whitespace-pre-wrap">
                    {enq.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: SETTINGS & LEGAL PAGES */}
        {activeTab === 'settings' && settingsForm && (
          <form
            onSubmit={handleSaveSettings}
            className="mt-8 border border-[#0B1F42]/15 bg-white p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#0B1F42]">
              Firm Information, SEO &amp; Legal Pages
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                  Firm Name
                </label>
                <input
                  type="text"
                  value={settingsForm.firmName || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, firmName: e.target.value })}
                  className="w-full border border-[#0B1F42]/25 px-3 py-2 text-sm text-[#0B1F42]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                  Official Email
                </label>
                <input
                  type="email"
                  value={settingsForm.email || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  className="w-full border border-[#0B1F42]/25 px-3 py-2 text-sm text-[#0B1F42]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={settingsForm.phone || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  className="w-full border border-[#0B1F42]/25 px-3 py-2 text-sm text-[#0B1F42]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                  Office Hours
                </label>
                <input
                  type="text"
                  value={settingsForm.officeHours || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, officeHours: e.target.value })}
                  className="w-full border border-[#0B1F42]/25 px-3 py-2 text-sm text-[#0B1F42]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                Verified Chamber Address
              </label>
              <input
                type="text"
                value={settingsForm.address || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                className="w-full border border-[#0B1F42]/25 px-3 py-2 text-sm text-[#0B1F42]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                Privacy Policy HTML
              </label>
              <textarea
                rows={6}
                value={settingsForm.privacyPolicyHtml || ''}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, privacyPolicyHtml: e.target.value })
                }
                className="w-full border border-[#0B1F42]/25 px-3 py-2 text-xs font-mono text-[#0B1F42]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#334155] mb-1">
                Disclaimer HTML
              </label>
              <textarea
                rows={6}
                value={settingsForm.disclaimerHtml || ''}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, disclaimerHtml: e.target.value })
                }
                className="w-full border border-[#0B1F42]/25 px-3 py-2 text-xs font-mono text-[#0B1F42]"
              />
            </div>

            <button
              type="submit"
              className="bg-[#0B1F42] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#0284C7] transition-colors"
            >
              Save Settings
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
