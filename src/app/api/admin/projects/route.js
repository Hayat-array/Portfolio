import { createCollectionHandlers } from '@/lib/admin-crud';
import { DEFAULT_PROJECTS } from '@/lib/default-data';
import { getProjectsData } from '@/lib/portfolio-data';

function normalizeProject(body) {
  const images = Array.isArray(body.images)
    ? body.images.filter(Boolean)
    : body.image
      ? [body.image]
      : [];
  const tags = Array.isArray(body.tags)
    ? body.tags.filter(Boolean)
    : typeof body.tags === 'string'
      ? body.tags.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

  const githubUrl = String(body.githubUrl || '').trim();
  const liveUrl = String(body.liveUrl || '').trim();
  const link = liveUrl || githubUrl || String(body.link || '').trim();

  return {
    title: String(body.title || '').trim(),
    description: String(body.description || '').trim(),
    category: String(body.category || 'Web App').trim(),
    image: images[0] || body.image || '/projects/portfolio_engine_mockup.png',
    images,
    tags,
    githubUrl,
    liveUrl,
    link,
    aiHint: String(body.aiHint || body.description || '').trim(),
  };
}

const handlers = createCollectionHandlers({
  collectionName: 'projects',
  getItems: getProjectsData,
  defaultIds: DEFAULT_PROJECTS.map((p) => p.id),
  prepareCreate: normalizeProject,
  prepareUpdate: normalizeProject,
});

export const { GET, POST, PUT, DELETE } = handlers;
