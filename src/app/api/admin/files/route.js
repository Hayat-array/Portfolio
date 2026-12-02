import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import fs from 'fs/promises';
import path from 'path';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getPortfolioDb, getUploadedFilesList } from '@/lib/portfolio-data';

export async function GET() {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbFiles = await getUploadedFilesList();

    // Also list static files in public/resume, public/projects, public/study, public/certificates (top-level summary)
    const publicDir = path.join(process.cwd(), 'public');
    const staticFolders = ['resume', 'projects', 'study', 'certificates'];
    const staticFiles = [];

    for (const folder of staticFolders) {
      const folderPath = path.join(publicDir, folder);
      try {
        const entries = await fs.readdir(folderPath, { withFileTypes: true });
        for (const entry of entries) {
          if (entry.isFile()) {
            staticFiles.push({
              id: `public/${folder}/${entry.name}`,
              name: entry.name,
              url: `/${folder}/${entry.name}`,
              folder,
              source: 'public',
            });
          } else if (entry.isDirectory()) {
            const subPath = path.join(folderPath, entry.name);
            const subEntries = await fs.readdir(subPath, { withFileTypes: true });
            for (const sub of subEntries) {
              if (sub.isFile()) {
                staticFiles.push({
                  id: `public/${folder}/${entry.name}/${sub.name}`,
                  name: sub.name,
                  url: `/${folder}/${entry.name}/${sub.name}`,
                  folder: `${folder}/${entry.name}`,
                  source: 'public',
                });
              }
            }
          }
        }
      } catch {
        // Folder may not exist
      }
    }

    return NextResponse.json({
      uploadedFiles: dbFiles.map((f) => ({
        ...f,
        id: f._id,
        url: `/api/files/${f._id}`,
        source: 'database',
      })),
      staticFiles,
    });
  } catch (error) {
    console.error('List files error:', error);
    return NextResponse.json({ error: 'Failed to list files' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, source, publicUrl } = body || {};

    if (source === 'public' && publicUrl) {
      // Safely delete a file inside public/ (prevent path traversal)
      const publicRoot = path.resolve(process.cwd(), 'public');
      const relative = String(publicUrl).replace(/^\/+/, '');
      const targetPath = path.resolve(publicRoot, relative);
      if (!targetPath.startsWith(publicRoot + path.sep)) {
        return NextResponse.json({ error: 'Invalid file path' }, { status: 400 });
      }
      await fs.unlink(targetPath);
      return NextResponse.json({ success: true, deleted: publicUrl });
    }

    if (!id) {
      return NextResponse.json({ error: 'Missing file id' }, { status: 400 });
    }

    const db = await getPortfolioDb(5000);
    const query = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { id };
    const result = await db.collection('uploaded_files').deleteOne(query);

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, deleted: id });
  } catch (error) {
    console.error('Delete file error:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete file' }, { status: 500 });
  }
}
