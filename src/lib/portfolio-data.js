import clientPromise from './mongodb';
import {
  DEFAULT_ABOUT,
  DEFAULT_BLOGS,
  DEFAULT_CONTACT,
  DEFAULT_HERO,
  DEFAULT_PROJECTS,
  DEFAULT_RESUMES,
} from './default-data';
import { academicRecords, certificates as defaultCertificates } from './certificates-data';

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
