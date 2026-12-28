import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getPortfolioDb, getSiteContentData } from '@/lib/portfolio-data';

export async function GET() {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const content = await getSiteContentData();
    return NextResponse.json({ content });
  } catch (error) {
    console.error('GET site-content error:', error);
    return NextResponse.json({ error: 'Failed to load site content' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    const { section, data } = body || {};

    if (!section || !['hero', 'about', 'contact', 'skills', 'privacy'].includes(section)) {
      return NextResponse.json({ error: 'Invalid section' }, { status: 400 });
    }

    const db = await getPortfolioDb(6000);
    await db.collection('site_content').updateOne(
      { section },
      {
        $set: {
          section,
          data,
          updatedAt: new Date().toISOString(),
        },
      },
      { upsert: true }
    );

    revalidatePath('/');
    return NextResponse.json({ success: true, section, data });
  } catch (error) {
    console.error('PUT site-content error:', error);
    return NextResponse.json({ error: error.message || 'Failed to update site content' }, { status: 500 });
  }
}
