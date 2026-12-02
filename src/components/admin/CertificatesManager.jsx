'use client';

import { useState } from 'react';
import { Award, Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { CERTIFICATE_CATEGORIES } from '@/lib/certificates-data';
import { FileUploadField } from './FileUploadField';

const CATEGORIES = CERTIFICATE_CATEGORIES.filter((c) => c !== 'All');

const EMPTY_FORM = {
  id: '',
  title: '',
  issuer: '',
  description: '',
  category: 'AI & Cloud',
  badge: 'Certificate',
  folder: 'achievements',
  educationRef: '',
  image: '',
  pdf: '',
};

export function CertificatesManager({ initialCertificates = [], studies = [], onNotify }) {
  const [certs, setCerts] = useState(initialCertificates);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  async function refresh() {
    const res = await fetch('/api/admin/certificates');
    if (res.ok) {
      const data = await res.json();
      setCerts(data.items || []);
    }
  }

  function startEdit(cert) {
    setForm({
      id: cert.id || '',
      title: cert.title || '',
      issuer: cert.issuer || '',
      description: cert.description || '',
      category: cert.category || 'AI & Cloud',
      badge: cert.badge || 'Certificate',
      folder: cert.folder || 'achievements',
      educationRef: cert.educationRef || '',
      image: cert.image || '',
      pdf: cert.pdf || '',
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
    if (!form.title.trim() || !form.issuer.trim()) return;
    setSaving(true);
    try {
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/certificates', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save certificate');
      await refresh();
      resetForm();
      onNotify?.(editing ? 'Certificate updated!' : 'New certificate added!');
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(cert) {
    if (!confirm(`Delete certificate "${cert.title}"?`)) return;
    try {
      const res = await fetch('/api/admin/certificates', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: cert.id, _id: cert._id }),
      });
      if (!res.ok) throw new Error('Failed to delete certificate');
      await refresh();
      onNotify?.('Certificate deleted.');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            {editing ? 'Edit Certificate / Achievement' : 'Add Certificate (Education or Achievement)'}
          </CardTitle>
          <CardDescription>
            Add a certificate for any education milestone or achievement. Supports image, PDF, or both.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Certificate Title *</label>
                <Input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. AWS Cloud Practitioner"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Issuer / Organization *</label>
                <Input
                  required
                  value={form.issuer}
                  onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                  placeholder="e.g. Amazon Web Services"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                  <option value="Education & Academic">Education & Academic</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Badge Label</label>
                <Input
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  placeholder="e.g. Winner / Certified / Distinction"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Linked Education (Optional)</label>
                <select
                  value={form.educationRef}
                  onChange={(e) => setForm({ ...form, educationRef: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="">General Achievement (No specific education)</option>
                  {studies.map((s) => (
                    <option key={s.id || s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Description</label>
              <Textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="What did you achieve or learn?"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FileUploadField
                label="Certificate Image (Optional)"
                value={form.image}
                onChange={(image) => setForm({ ...form, image })}
                accept="image/*"
                category="certificates"
                placeholder="/certificates/... or upload image"
              />
              <FileUploadField
                label="Certificate PDF (Optional)"
                value={form.pdf}
                onChange={(pdf) => setForm({ ...form, pdf })}
                accept="application/pdf"
                category="certificates"
                placeholder="/certificates/...pdf or upload PDF"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
                {editing ? 'Save Certificate' : 'Add Certificate'}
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
        {certs.map((cert) => (
          <Card key={cert.id || cert.title} className="overflow-hidden flex flex-col">
            {cert.image && (
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" />
              </div>
            )}
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-sm line-clamp-1">{cert.title}</CardTitle>
                <Badge variant="secondary" className="shrink-0 text-[10px]">
                  {cert.badge || cert.category}
                </Badge>
              </div>
              <CardDescription className="text-xs">
                {cert.issuer}
                {cert.educationRef ? ` • ${cert.educationRef}` : ''}
              </CardDescription>
            </CardHeader>
            <CardContent className="mt-auto pt-2 flex items-center justify-end gap-1.5 border-t">
              <Button size="sm" variant="outline" onClick={() => startEdit(cert)}>
                <Pencil className="h-3.5 w-3.5 mr-1" /> Edit
              </Button>
              <Button size="sm" variant="destructive" onClick={() => handleDelete(cert)}>
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
