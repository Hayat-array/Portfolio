import clientPromise from './mongodb';
import {
  DEFAULT_ABOUT,
  DEFAULT_BLOGS,
  DEFAULT_CONTACT,
  DEFAULT_HERO,
  DEFAULT_PRIVACY,
  DEFAULT_PROJECTS,
  DEFAULT_RESUMES,
} from './default-data';
import { academicRecords, certificates as defaultCertificates } from './certificates-data';
import { getPublicRepositoryUrl, getRepositoryAudit } from './repository-audit';

let dbUnavailableUntil = 0;

export async function getPortfolioDb(timeoutMs = 2000) {
  if (Date.now() < dbUnavailableUntil) {
    throw new Error('DB temporarily unavailable (fast fallback)');
  }
  try {
    const client = await Promise.race([
      clientPromise,
      new Promise((_, reject) => setTimeout(() => reject(new Error('DB connection timeout')), timeoutMs)),
    ]);
    return client.db('portfolio');
  } catch (err) {
    dbUnavailableUntil = Date.now() + 30_000;
    throw err;
  }
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Add deterministic IDs to static academic records if missing
export const DEFAULT_STUDIES = academicRecords.map((item, idx) => ({
  id: item.id || `study-${slugify(item.title) || idx}`,
  ...item,
}));

export const DEFAULT_CERTIFICATES = defaultCertificates;

/**
 * Generic merger: starts with static defaults, applies DB overrides & tombstones (isDeleted),
 * and prepends/appends DB-only items.
 */
function mergeWithDefaults(defaults, dbDocs, { idKey = 'id', prependNew = false } = {}) {
  const cleanDb = JSON.parse(JSON.stringify(dbDocs || []));
  const dbById = new Map();
  const dbByTitle = new Map();

  for (const doc of cleanDb) {
    if (doc[idKey]) dbById.set(doc[idKey], doc);
    if (doc.title) dbByTitle.set(doc.title, doc);
  }

  const matchedDbIds = new Set();
  const mergedDefaults = [];

  for (const base of defaults) {
    const match = dbById.get(base[idKey]) || (base.title ? dbByTitle.get(base.title) : null);
    if (match) {
      matchedDbIds.add(match._id || match[idKey] || match.title);
      if (!match.isDeleted) {
        mergedDefaults.push({ ...base, ...match, id: base[idKey] || match[idKey] });
      }
    } else {
      mergedDefaults.push(base);
    }
  }

  const newItems = cleanDb.filter((doc) => {
    if (doc.isDeleted) return false;
    const key = doc._id || doc[idKey] || doc.title;
    return !matchedDbIds.has(key);
  });

  return prependNew ? [...newItems, ...mergedDefaults] : [...mergedDefaults, ...newItems];
}

export async function getProjectsData() {
  try {
    const db = await getPortfolioDb(1500);
    let dbProjects = await db.collection('projects').find({}).sort({ createdAt: -1 }).toArray();
    if (dbProjects.length === 0) {
      dbProjects = await db.collection('Hayat').find({}).toArray();
    }
    return mergeWithDefaults(DEFAULT_PROJECTS, dbProjects, { prependNew: true });
  } catch {
    return DEFAULT_PROJECTS;
  }
}

/** Public routes use an allowlist so private/unlisted GitHub URLs from defaults
 * or MongoDB overrides never reach browser-rendered project payloads. Admin APIs
 * continue using getProjectsData and retain their existing editing behavior. */
export async function getPublicProjectsData() {
  const projects = await getProjectsData();
  return projects.map((project) => {
    const publicRepository = getPublicRepositoryUrl(project.id);
    const audit = getRepositoryAudit(project.id);
    const allowed = publicRepository.toLowerCase();
    const scrub = (value) => typeof value === 'string' ? value
      .replace(/https?:\/\/github\.com\/Hayat-array\/[A-Za-z0-9._-]+(?:\.git)?/gi, (url) => url.replace(/\.git$/i, '').toLowerCase() === allowed ? publicRepository : '')
      .replace(/git@github\.com:Hayat-array\/[A-Za-z0-9._-]+(?:\.git)?/gi, (url) => url.toLowerCase().replace(/^git@github\.com:/, 'https://github.com/').replace(/\.git$/i, '') === allowed ? publicRepository : '')
      : Array.isArray(value) ? value.map(scrub)
      : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, scrub(item)]))
      : value;
    const safe = scrub({ ...project, title: audit.publicTitle || project.title, githubUrl: publicRepository });
    if (typeof safe.githubUrl !== 'string') safe.githubUrl = publicRepository;
    return safe;
  });
}

export async function getResumesData() {
  try {
    const db = await getPortfolioDb(1500);
    const dbResumes = await db.collection('resumes').find({}).sort({ isPrimary: -1, createdAt: -1 }).toArray();
    return mergeWithDefaults(DEFAULT_RESUMES, dbResumes, { prependNew: true });
  } catch {
    return DEFAULT_RESUMES;
  }
}

export async function getStudiesData() {
  try {
    const db = await getPortfolioDb(1500);
    const dbStudies = await db.collection('studies').find({}).sort({ createdAt: -1 }).toArray();
    return mergeWithDefaults(DEFAULT_STUDIES, dbStudies, { prependNew: true });
  } catch {
    return DEFAULT_STUDIES;
  }
}

export async function getCertificatesData() {
  try {
    const db = await getPortfolioDb(1500);
    const dbCerts = await db.collection('certificates').find({}).sort({ createdAt: -1 }).toArray();
    return mergeWithDefaults(DEFAULT_CERTIFICATES, dbCerts, { prependNew: true });
  } catch {
    return DEFAULT_CERTIFICATES;
  }
}

export async function getBlogsData({ includeUnpublished = false } = {}) {
  try {
    const db = await getPortfolioDb(1500);
    const dbBlogs = await db.collection('blogs').find({}).sort({ createdAt: -1 }).toArray();
    const merged = mergeWithDefaults(DEFAULT_BLOGS, dbBlogs, { prependNew: true });
    return includeUnpublished ? merged : merged.filter((b) => b.published !== false);
  } catch {
    return includeUnpublished ? DEFAULT_BLOGS : DEFAULT_BLOGS.filter((b) => b.published !== false);
  }
}

export async function getBlogBySlug(slug) {
  const blogs = await getBlogsData({ includeUnpublished: false });
  return blogs.find((b) => b.slug === slug || b.id === slug) || null;
}

export async function getSiteContentData() {
  const defaults = {
    hero: DEFAULT_HERO,
    about: DEFAULT_ABOUT,
    contact: DEFAULT_CONTACT,
    privacy: DEFAULT_PRIVACY,
    skills: null, // null means use built-in skillsList unless overridden
  };
  try {
    const db = await getPortfolioDb(1500);
    const docs = await db.collection('site_content').find({}).toArray();
    const result = { ...defaults };
    for (const doc of docs) {
      if (doc.section && doc.data) {
        result[doc.section] = {
          ...(defaults[doc.section] || {}),
          ...JSON.parse(JSON.stringify(doc.data)),
        };
      }
    }
    return result;
  } catch {
    return defaults;
  }
}

export async function getUploadedFilesList() {
  try {
    const db = await getPortfolioDb(2000);
    const files = await db
      .collection('uploaded_files')
      .find({}, { projection: { data: 0 } })
      .sort({ createdAt: -1 })
      .toArray();
    return JSON.parse(JSON.stringify(files));
  } catch {
    return [];
  }
}
