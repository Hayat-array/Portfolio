'use client';

import { useState } from 'react';
import { GraduationCap, Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { FileUploadField } from './FileUploadField';

const EMPTY_FORM = {
  id: '',
  title: '',
  institution: '',
  description: '',
  category: 'Academic',
  grade: '',
  period: '',
  image: '',
  pdf: '',
};

export function StudiesManager({ initialStudies = [], onNotify }) {
  const [studies, setStudies] = useState(initialStudies);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  async function refresh() {
    const res = await fetch('/api/admin/studies');
    if (res.ok) {
      const data = await res.json();
      setStudies(data.items || []);
    }
  }

  function startEdit(study) {
    setForm({
      id: study.id || '',
      title: study.title || '',
      institution: study.institution || '',
      description: study.description || '',
      category: study.category || 'Academic',
      grade: study.grade || '',
      period: study.period || '',
      image: study.image || '',
      pdf: study.pdf || '',
    });
    setEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setEditing(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.institution.trim()) return;
    setSaving(true);
    try {
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/studies', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save education record');
      await refresh();
      resetForm();
      onNotify?.(editing ? 'Education record updated!' : 'New education record added!');
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(study) {
    if (!confirm(`Delete education record "${study.title}"?`)) return;
    try {
      const res = await fetch('/api/admin/studies', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: study.id, _id: study._id }),
      });
      if (!res.ok) throw new Error('Failed to delete education record');
      await refresh();
      onNotify?.('Education record deleted.');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            {editing ? 'Edit Education / Academic Record' : 'Add New Education / Academic Record'}
          </CardTitle>
          <CardDescription>
            Add degrees, semester results, board exams, or courses along with marksheet photos or PDFs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Title / Degree / Semester *</label>
                <Input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. B.Tech 3rd Year 6th Semester Result"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Institution / Board *</label>
                <Input
                  required
                  value={form.institution}
                  onChange={(e) => setForm({ ...form, institution: e.target.value })}
                  placeholder="e.g. RTU Kota / JECRC"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Category</label>
                <Input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="Academic"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Grade / CGPA / % (Optional)</label>
                <Input
                  value={form.grade}
                  onChange={(e) => setForm({ ...form, grade: e.target.value })}
                  placeholder="e.g. 9.10 CGPA"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Year / Period (Optional)</label>
                <Input
                  value={form.period}
                  onChange={(e) => setForm({ ...form, period: e.target.value })}
                  placeholder="e.g. 2025 - 2026"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Description</label>
              <Textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Subjects, highlights, or achievements..."
              />
            </div>

            <FileUploadField
              label="Marksheet / Result Image"
              value={form.image}
              onChange={(image) => setForm({ ...form, image })}
              accept="image/*"
              category="studies"
              placeholder="/study/10th.png or upload image"
            />

            <FileUploadField
              label="Optional PDF Document"
              value={form.pdf}
              onChange={(pdf) => setForm({ ...form, pdf })}
              accept="application/pdf"
              category="studies"
              placeholder="Optional marksheet PDF"
            />

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
                {editing ? 'Save Changes' : 'Add Education'}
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {studies.map((study) => (
          <Card key={study.id || study.title} className="overflow-hidden flex flex-col">
            {study.image && (
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                <img src={study.image} alt={study.title} className="w-full h-full object-cover object-top" />
              </div>
            )}
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base line-clamp-1">{study.title}</CardTitle>
                <Badge variant="outline" className="shrink-0 text-[10px]">
                  {study.institution}
                </Badge>
              </div>
              <CardDescription className="line-clamp-2 text-xs">
                {study.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="mt-auto pt-2 flex items-center justify-end gap-1.5 border-t">
              <Button size="sm" variant="outline" onClick={() => startEdit(study)}>
                <Pencil className="h-3.5 w-3.5 mr-1" /> Edit
              </Button>
              <Button size="sm" variant="destructive" onClick={() => handleDelete(study)}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
