'use client';

import { useState } from 'react';
import { Plus, Pencil, Trash2, ExternalLink, Github, Globe, Loader2, FolderKanban } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { MultiImageUploadField } from './FileUploadField';

const PROJECT_CATEGORIES = [
  'Web App',
  'Website',
  'AI / Python',
  'Machine Learning',
  'Full Stack',
  'Frontend',
  'Backend',
  'Mobile',
  'Terminal App',
  'Interactive',
  'Education',
];

const EMPTY_FORM = {
  id: '',
  title: '',
  description: '',
  category: 'Web App',
  tags: '',
  images: [],
  githubUrl: '',
  liveUrl: '',
};

export function ProjectsManager({ initialProjects = [], onNotify }) {
  const [projects, setProjects] = useState(initialProjects);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  async function refresh() {
    const res = await fetch('/api/admin/projects');
    if (res.ok) {
      const data = await res.json();
      setProjects(data.items || []);
    }
  }

  function startEdit(project) {
    setForm({
      id: project.id || '',
      title: project.title || '',
      description: project.description || '',
      category: project.category || 'Web App',
      tags: Array.isArray(project.tags) ? project.tags.join(', ') : project.tags || '',
      images: project.images?.length ? project.images : project.image ? [project.image] : [],
      githubUrl:
        project.githubUrl ||
        (project.link && project.link.includes('github.com') ? project.link : ''),
      liveUrl:
        project.liveUrl ||
        project.website ||
        (project.link && !project.link.includes('github.com') ? project.link : ''),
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
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/projects', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save project');
      await refresh();
      resetForm();
      onNotify?.(editing ? 'Project updated!' : 'New project added!');
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(project) {
    if (!confirm(`Delete project "${project.title}"?`)) return;
    try {
      const res = await fetch('/api/admin/projects', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: project.id, _id: project._id }),
      });
      if (!res.ok) throw new Error('Failed to delete project');
      await refresh();
      onNotify?.('Project deleted.');
    } catch (err) {
      onNotify?.(err.message, 'error');
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderKanban className="h-5 w-5 text-primary" />
            {editing ? 'Edit Project' : 'Add New Project'}
          </CardTitle>
          <CardDescription>
            Upload one or more photos. GitHub link and Live Website link are both optional.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Project Title *</label>
                <Input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. NeuroGuard AI"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {PROJECT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Description *</label>
              <Textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe what the project does, tech highlights, and impact..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium flex items-center gap-1.5">
                  <Github className="h-4 w-4" /> GitHub Link (Optional)
                </label>
                <Input
                  type="url"
                  value={form.githubUrl}
                  onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                  placeholder="https://github.com/username/repo"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium flex items-center gap-1.5">
                  <Globe className="h-4 w-4" /> Live Website Link (Optional)
                </label>
                <Input
                  type="url"
                  value={form.liveUrl}
                  onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                  placeholder="https://my-project.vercel.app"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Tags (comma-separated)</label>
              <Input
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                placeholder="Next.js, MongoDB, Tailwind CSS, AI"
              />
            </div>

            <MultiImageUploadField
              label="Project Photos (Upload or paste URLs)"
              values={form.images}
              onChange={(images) => setForm({ ...form, images })}
              category="projects"
            />

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
                {editing ? 'Save Changes' : 'Add Project'}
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
        {projects.map((project) => {
          const thumb = project.images?.[0] || project.image;
          return (
            <Card key={project.id || project.title} className="overflow-hidden flex flex-col">
              {thumb && (
                <div className="aspect-video w-full overflow-hidden bg-muted">
                  <img src={thumb} alt={project.title} className="w-full h-full object-cover" />
                </div>
              )}
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base line-clamp-1">{project.title}</CardTitle>
                  <Badge variant="secondary" className="shrink-0 text-[10px]">
                    {project.category}
                  </Badge>
                </div>
                <CardDescription className="line-clamp-2 text-xs">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto pt-2 flex flex-wrap items-center justify-between gap-2 border-t">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary flex items-center gap-1">
                      <Github className="h-3.5 w-3.5" /> GitHub
                    </a>
                  )}
                  {(project.liveUrl || (project.link && !project.link.includes('github.com'))) && (
                    <a
                      href={project.liveUrl || project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary flex items-center gap-1"
                    >
                      <ExternalLink className="h-3.5 w-3.5" /> Live
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <Button size="sm" variant="outline" onClick={() => startEdit(project)}>
                    <Pencil className="h-3.5 w-3.5 mr-1" /> Edit
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(project)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
