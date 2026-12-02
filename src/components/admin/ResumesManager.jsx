'use client';

import { useState } from 'react';
import { FileText, Plus, Pencil, Trash2, Eye, Star, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { FileUploadField } from './FileUploadField';

const EMPTY_FORM = {
  id: '',
  title: '',
  subtitle: '',
  file: '',
  isPrimary: false,
};

export function ResumesManager({ initialResumes = [], onNotify }) {
  const [resumes, setResumes] = useState(initialResumes);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  async function refresh() {
    const res = await fetch('/api/admin/resumes');
    if (res.ok) {
      const data = await res.json();
      setResumes(data.items || []);
    }
  }

  function startEdit(resume) {
    setForm({
      id: resume.id || '',
      title: resume.title || '',
      subtitle: resume.subtitle || '',
      file: resume.file || '',
      isPrimary: Boolean(resume.isPrimary),
    });
    setEditing(true);
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setEditing(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.file.trim()) {
      onNotify?.('Please enter a title and upload or link a resume PDF.', 'error');
      return;
    }
    setSaving(true);
    try {
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/resumes', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save resume');
      await refresh();
      resetForm();
      onNotify?.(editing ? 'Resume updated!' : 'New updated resume added!');
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(resume) {
    if (!confirm(`Delete resume "${resume.title}"?`)) return;
    try {
      const res = await fetch('/api/admin/resumes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: resume.id, _id: resume._id }),
      });
      if (!res.ok) throw new Error('Failed to delete resume');
      await refresh();
      onNotify?.('Resume deleted.');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            {editing ? 'Update Resume' : 'Add New Updated Resume'}
          </CardTitle>
          <CardDescription>
            Upload a new PDF resume or paste a link. Visitors can view and download all active resumes on /resumes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Resume Title *</label>
                <Input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Resume 2026 (ML & Full-Stack)"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Subtitle / Role Focus</label>
                <Input
                  value={form.subtitle}
                  onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                  placeholder="e.g. Updated for Software Engineering & AI roles"
                />
              </div>
            </div>

            <FileUploadField
              label="Resume PDF *"
              value={form.file}
              onChange={(file) => setForm({ ...form, file })}
              accept="application/pdf"
              category="resumes"
              placeholder="/resume/Hayat_Ali_Resume.pdf or upload PDF"
            />

            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.isPrimary}
                onChange={(e) => setForm({ ...form, isPrimary: e.target.checked })}
                className="rounded border-input"
              />
              <span>Set as Primary / Featured Resume</span>
            </label>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
                {editing ? 'Save Resume' : 'Add Resume'}
              </Button>
              {editing && (
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel Edit
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resumes.map((resume) => (
          <Card key={resume.id || resume.title}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileText className="h-4 w-4 text-primary" />
                    {resume.title}
                  </CardTitle>
                  <CardDescription className="mt-1">{resume.subtitle}</CardDescription>
                </div>
                {resume.isPrimary && (
                  <Badge className="gap-1">
                    <Star className="h-3 w-3" /> Primary
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-2 pt-2 border-t">
              <Button size="sm" variant="outline" asChild>
                <a href={resume.file} target="_blank" rel="noopener noreferrer">
                  <Eye className="h-3.5 w-3.5 mr-1" /> Open PDF
                </a>
              </Button>
              <div className="flex items-center gap-1.5">
                <Button size="sm" variant="outline" onClick={() => startEdit(resume)}>
                  <Pencil className="h-3.5 w-3.5 mr-1" /> Edit
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(resume)}>
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
