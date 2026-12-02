'use client';

import { useState } from 'react';
import { BookOpen, Plus, Pencil, Trash2, ExternalLink, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { FileUploadField } from './FileUploadField';

const EMPTY_FORM = {
  id: '',
  title: '',
  slug: '',
  category: 'Tech & Engineering',
  readTime: '4 min read',
  tags: '',
  coverImage: '',
  excerpt: '',
  content: '',
  published: true,
};

export function BlogsManager({ initialBlogs = [], onNotify }) {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  async function refresh() {
    const res = await fetch('/api/admin/blogs');
    if (res.ok) {
      const data = await res.json();
      setBlogs(data.items || []);
    }
  }

  function startEdit(blog) {
    setForm({
      id: blog.id || '',
      title: blog.title || '',
      slug: blog.slug || '',
      category: blog.category || 'Tech & Engineering',
      readTime: blog.readTime || '4 min read',
      tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : blog.tags || '',
      coverImage: blog.coverImage || '',
      excerpt: blog.excerpt || '',
      content: blog.content || '',
      published: blog.published !== false,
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
    if (!form.title.trim() || !form.content.trim()) return;
    setSaving(true);
    try {
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/blogs', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save blog');
      await refresh();
      resetForm();
      onNotify?.(editing ? 'Blog post updated!' : 'New blog post published!');
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(blog) {
    if (!confirm(`Delete blog post "${blog.title}"?`)) return;
    try {
      const res = await fetch('/api/admin/blogs', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: blog.id, _id: blog._id }),
      });
      if (!res.ok) throw new Error('Failed to delete blog');
      await refresh();
      onNotify?.('Blog post deleted.');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            {editing ? 'Edit Blog Post' : 'Write New Blog Post'}
          </CardTitle>
          <CardDescription>
            Publish articles, project case studies, or tutorials to your /blogs page and homepage.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Blog Title *</label>
                <Input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. How I Built NeuroGuard AI"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">URL Slug (Optional, auto-generated)</label>
                <Input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="how-i-built-neuroguard-ai"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Category</label>
                <Input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="AI & Machine Learning"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Read Time</label>
                <Input
                  value={form.readTime}
                  onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                  placeholder="5 min read"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Tags (comma-separated)</label>
                <Input
                  value={form.tags}
                  onChange={(e) => setForm({ ...form, tags: e.target.value })}
                  placeholder="AI, Next.js, Tutorial"
                />
              </div>
            </div>

            <FileUploadField
              label="Cover Image (Optional)"
              value={form.coverImage}
              onChange={(coverImage) => setForm({ ...form, coverImage })}
              accept="image/*"
              category="blogs"
              placeholder="Upload cover photo or paste URL"
            />

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Short Summary / Excerpt</label>
              <Textarea
                rows={2}
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                placeholder="A brief 1-2 sentence summary shown on blog cards..."
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Article Content * (Supports headings with ### and bullet points -)</label>
              <Textarea
                required
                rows={8}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                placeholder="Write your full blog post here..."
              />
            </div>

            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="rounded border-input"
              />
              <span>Published (visible to visitors)</span>
            </label>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
                {editing ? 'Save Blog Post' : 'Publish Blog Post'}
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
        {blogs.map((blog) => (
          <Card key={blog.id || blog.slug} className="overflow-hidden flex flex-col">
            {blog.coverImage && (
              <div className="aspect-video w-full overflow-hidden bg-muted">
                <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
              </div>
            )}
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base line-clamp-1">{blog.title}</CardTitle>
                <Badge variant={blog.published !== false ? 'default' : 'secondary'}>
                  {blog.published !== false ? 'Published' : 'Draft'}
                </Badge>
              </div>
              <CardDescription className="line-clamp-2 text-xs">
                {blog.excerpt || blog.content}
              </CardDescription>
            </CardHeader>
            <CardContent className="mt-auto pt-2 flex items-center justify-between gap-2 border-t">
              <Button size="sm" variant="ghost" asChild>
                <a href={`/blogs/${blog.slug}`} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3.5 w-3.5 mr-1" /> View
                </a>
              </Button>
              <div className="flex items-center gap-1.5">
                <Button size="sm" variant="outline" onClick={() => startEdit(blog)}>
                  <Pencil className="h-3.5 w-3.5 mr-1" /> Edit
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(blog)}>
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
