import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { DEFAULT_RESUMES } from '@/lib/default-data';
import { getPortfolioDb, getResumesData } from '@/lib/portfolio-data';
import { createCollectionHandlers } from '@/lib/admin-crud';

function normalizeResume(body) {
  return {
    title: String(body.title || 'Updated Resume').trim(),
    subtitle: String(body.subtitle || 'Latest CV').trim(),
    file: String(body.file || '').trim(),
    isPrimary: Boolean(body.isPrimary),
  };
}

const baseHandlers = createCollectionHandlers({
  collectionName: 'resumes',
  getItems: getResumesData,
  defaultIds: DEFAULT_RESUMES.map((r) => r.id),
  prepareCreate: normalizeResume,
  prepareUpdate: normalizeResume,
});

export const { GET, DELETE } = baseHandlers;

export async function POST(request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await request.json();
  if (body.isPrimary) {
    try {
      const db = await getPortfolioDb(5000);
      await db.collection('resumes').updateMany({}, { $set: { isPrimary: false } });
    } catch {
      // ignore
    }
  }
  const res = await baseHandlers.POST(
    new Request(request.url, {
      method: 'POST',
      headers: request.headers,
      body: JSON.stringify(body),
    })
  );
  revalidatePath('/resumes');
  return res;
}

export async function PUT(request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await request.json();
  if (body.isPrimary) {
    try {
      const db = await getPortfolioDb(5000);
      await db.collection('resumes').updateMany({}, { $set: { isPrimary: false } });
    } catch {
      // ignore
    }
  }
  const res = await baseHandlers.PUT(
    new Request(request.url, {
      method: 'PUT',
      headers: request.headers,
      body: JSON.stringify(body),
    })
  );
  revalidatePath('/resumes');
  return res;
}
