import { NextResponse } from 'next/server';
import { Binary } from 'mongodb';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getPortfolioDb } from '@/lib/portfolio-data';

const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'application/pdf',
  'text/plain',
  'text/csv',
  'application/json',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

const MAX_FILE_SIZE = 12 * 1024 * 1024; // 12 MB (safely below MongoDB 16MB BSON limit)

export async function POST(request) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const files = formData.getAll('files');
    const singleFile = formData.get('file');
    const category = String(formData.get('category') || 'general');

    const uploadList = files.length > 0 ? files : singleFile ? [singleFile] : [];

    if (uploadList.length === 0) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const db = await getPortfolioDb(8000);
    const uploaded = [];

    for (const file of uploadList) {
      if (!file || typeof file.arrayBuffer !== 'function') continue;

      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { error: `File "${file.name}" exceeds 12MB limit.` },
          { status: 400 }
        );
      }

      const normalizedMime = String(file.type || 'application/octet-stream').split(';')[0].trim().toLowerCase();
      if (!ALLOWED_MIME_TYPES.has(normalizedMime)) {
        return NextResponse.json(
          { error: `Unsupported file type "${normalizedMime}".` },
          { status: 400 }
        );
      }

      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const doc = {
        name: String(file.name || 'upload').replace(/["\r\n\\\/]/g, '_'),
        originalName: String(file.name || 'upload').replace(/["\r\n\\\/]/g, '_'),
        mimeType: normalizedMime,
        size: file.size || buffer.length,
        category,
        data: new Binary(buffer),
        createdAt: new Date().toISOString(),
      };

      const result = await db.collection('uploaded_files').insertOne(doc);
      const id = result.insertedId.toString();

      uploaded.push({
        id,
        _id: id,
        name: doc.name,
        originalName: doc.originalName,
        mimeType: doc.mimeType,
        size: doc.size,
        category: doc.category,
        url: `/api/files/${id}`,
        createdAt: doc.createdAt,
      });
    }

    return NextResponse.json({
      success: true,
      file: uploaded[0] || null,
      files: uploaded,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: error.message || 'Upload failed' }, { status: 500 });
  }
}
