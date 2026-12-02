import { createCollectionHandlers } from '@/lib/admin-crud';
import { DEFAULT_BLOGS } from '@/lib/default-data';
import { getBlogsData } from '@/lib/portfolio-data';

function toSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function normalizeBlog(body) {
  const title = String(body.title || '').trim();
  const slug = toSlug(body.slug || title) || `blog-${Date.now()}`;
  const tags = Array.isArray(body.tags)
    ? body.tags.filter(Boolean)
    : typeof body.tags === 'string'
      ? body.tags.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

  return {
    title,
    slug,
    excerpt: String(body.excerpt || '').trim(),
    content: String(body.content || '').trim(),
    coverImage: String(body.coverImage || '').trim(),
    category: String(body.category || 'Tech & Engineering').trim(),
    tags,
    readTime: String(body.readTime || '4 min read').trim(),
    published: body.published !== false,
  };
}

const handlers = createCollectionHandlers({
  collectionName: 'blogs',
  getItems: () => getBlogsData({ includeUnpublished: true }),
  defaultIds: DEFAULT_BLOGS.map((b) => b.id),
  prepareCreate: normalizeBlog,
  prepareUpdate: normalizeBlog,
});

export const { GET, POST, PUT, DELETE } = handlers;
