import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { getPortfolioDb } from '@/lib/portfolio-data';

const SAFE_INLINE_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'application/pdf',
  'text/plain',
]);

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    if (!id) {
      return NextResponse.json({ error: 'Missing file id' }, { status: 400 });
    }

    const db = await getPortfolioDb(5000);
    const query = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { id };
    const fileDoc = await db.collection('uploaded_files').findOne(query);

    if (!fileDoc || !fileDoc.data) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }

    const buffer = Buffer.isBuffer(fileDoc.data)
      ? fileDoc.data
      : Buffer.from(fileDoc.data.buffer || fileDoc.data, 'base64');

    const url = new URL(request.url);
    const isDownload = url.searchParams.get('download') === '1';
    const rawMime = String(fileDoc.mimeType || 'application/octet-stream').split(';')[0].trim().toLowerCase();
    const isSafeInline = SAFE_INLINE_TYPES.has(rawMime);
    const contentType = isSafeInline ? rawMime : 'application/octet-stream';
    const disposition = isDownload || !isSafeInline ? 'attachment' : 'inline';
    const safeName = String(fileDoc.originalName || fileDoc.name || 'file').replace(/["\r\n\\\/]/g, '_');

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': String(buffer.length),
        'Content-Disposition': `${disposition}; filename="${safeName}"`,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Error serving file:', error);
    return NextResponse.json({ error: 'Failed to serve file' }, { status: 500 });
  }
}
