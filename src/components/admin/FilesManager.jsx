'use client';

import { useState, useEffect } from 'react';
import { Trash2, Copy, ExternalLink, FileText, Image as ImageIcon, RefreshCw, FolderOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileUploadField } from './FileUploadField';

export function FilesManager({ onNotify }) {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [staticFiles, setStaticFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quickUploadUrl, setQuickUploadUrl] = useState('');

  async function loadFiles() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/files');
      if (res.ok) {
        const data = await res.json();
        setUploadedFiles(data.uploadedFiles || []);
        setStaticFiles(data.staticFiles || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFiles();
  }, []);

  async function handleDelete(file) {
    if (!confirm(`Permanently delete file "${file.name}"?`)) return;
    try {
      const res = await fetch('/api/admin/files', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: file.id,
          source: file.source,
          publicUrl: file.url,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to delete file');
      await loadFiles();
      onNotify?.(`Deleted "${file.name}".`);
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  function copyUrl(url) {
    navigator.clipboard?.writeText(url);
    onNotify?.('File URL copied to clipboard!');
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-primary" />
                Files & Media Manager
              </CardTitle>
              <CardDescription>
                Upload new files or delete any uploaded or public file.
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={loadFiles} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-1 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <FileUploadField
            label="Quick Upload Any File (Image or PDF)"
            value={quickUploadUrl}
            onChange={(url) => {
              setQuickUploadUrl(url);
              if (url) loadFiles();
            }}
            category="media"
          />
        </CardContent>
      </Card>

      {/* Uploaded DB Files */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Uploaded Files ({uploadedFiles.length})</CardTitle>
          <CardDescription>Files uploaded via Admin Studio (stored in MongoDB).</CardDescription>
        </CardHeader>
        <CardContent>
          {uploadedFiles.length === 0 ? (
            <p className="text-sm text-muted-foreground">No uploaded files yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {uploadedFiles.map((file) => {
                const isImage = String(file.mimeType || '').startsWith('image/');
                return (
                  <div key={file.id} className="border rounded-lg p-3 flex flex-col gap-2 bg-card">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium truncate flex items-center gap-1.5">
                        {isImage ? <ImageIcon className="h-4 w-4 text-primary shrink-0" /> : <FileText className="h-4 w-4 text-primary shrink-0" />}
                        {file.name}
                      </span>
                      <Badge variant="secondary" className="text-[10px] shrink-0">
                        {file.category || 'general'}
                      </Badge>
                    </div>
                    {isImage && (
                      <div className="aspect-video rounded overflow-hidden bg-muted">
                        <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-1 mt-auto pt-2 border-t">
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="ghost" onClick={() => copyUrl(file.url)}>
                          <Copy className="h-3.5 w-3.5 mr-1" /> Copy URL
                        </Button>
                        <Button size="sm" variant="ghost" asChild>
                          <a href={file.url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      </div>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(file)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Static Public Files */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Public Static Files ({staticFiles.length})</CardTitle>
          <CardDescription>Existing files in /public (resumes, projects, study marksheets, certificates).</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-96 overflow-y-auto pr-1">
            {staticFiles.map((file) => (
              <div key={file.id} className="border rounded-md px-3 py-2 flex items-center justify-between gap-2 text-xs">
                <div className="truncate">
                  <p className="font-medium truncate">{file.name}</p>
                  <p className="text-muted-foreground truncate">{file.url}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => copyUrl(file.url)} title="Copy URL">
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-7 w-7" asChild title="Open">
                    <a href={file.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                  <Button size="icon" variant="destructive" className="h-7 w-7" onClick={() => handleDelete(file)} title="Delete file">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
