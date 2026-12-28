'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowUpRight, Command, FileText, FolderKanban, GraduationCap, Search } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

const navigationCommands = [
  { label: 'Projects', group: 'Navigate', href: '/#projects', Icon: FolderKanban },
  { label: 'Experience', group: 'Navigate', href: '/#experience', Icon: GraduationCap },
  { label: 'Skills', group: 'Navigate', href: '/#skills' },
  { label: 'Academic results', group: 'Navigate', href: '/#journey', Icon: GraduationCap },
  { label: 'Certificates', group: 'Navigate', href: '/#certificates' },
  { label: 'Resume', group: 'Navigate', href: '/resumes', Icon: FileText },
  { label: 'Contact', group: 'Navigate', href: '/#contact' },
  { label: 'Blog posts', group: 'Navigate', href: '/blogs' },
  { label: 'Support', group: 'Navigate', href: '/support' },
];

const defaultSkillNames = ['Python', 'Machine Learning', 'React', 'Next.js', 'Flask', 'MongoDB', 'TensorFlow', 'RAG'];

export function CommandPalette({ projects = [], blogs = [], skills = [] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const commands = useMemo(() => [
    ...navigationCommands,
    ...projects.map((project) => ({
      label: project.title,
      group: 'Project',
      description: (project.tags || []).slice(0, 3).join(' · '),
      href: project.id ? `/#project-${project.id}` : '/#projects',
      Icon: FolderKanban,
    })),
    ...(skills.length ? skills : defaultSkillNames.map((name) => ({ name }))).map((skill) => ({
      label: skill.name,
      group: 'Skill',
      description: 'Open technology section',
      href: '/#skills',
    })),
    ...blogs.map((blog) => ({
      label: blog.title,
      group: 'Blog',
      description: blog.category || 'Article',
      href: `/blogs/${blog.slug}`,
    })),
  ], [blogs, projects, skills]);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? commands.filter((command) => `${command.label} ${command.group} ${command.description || ''}`.toLowerCase().includes(normalizedQuery)).slice(0, 12)
    : commands.slice(0, 9);

  function openCommand(command) {
    setOpen(false);
    if (command.external) window.open(command.href, '_blank', 'noopener,noreferrer');
    else router.push(command.href);
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Search the portfolio, Ctrl or Command K" title="Search portfolio · Ctrl K" className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-transparent text-muted-foreground transition-colors hover:border-border hover:bg-card hover:text-foreground">
        <Search className="h-4 w-4" />
      </button>
      <Dialog open={open} onOpenChange={(nextOpen) => { setOpen(nextOpen); if (!nextOpen) setQuery(''); }}>
        <DialogContent className="top-[16vh] max-w-[620px] translate-y-0 gap-0 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-[0_32px_90px_-24px_rgba(15,23,42,0.55)] [&>button]:hidden">
          <DialogTitle className="sr-only">Search portfolio</DialogTitle>
          <DialogDescription className="sr-only">Search projects, skills, certificates, resume and blog posts.</DialogDescription>
          <div className="flex items-center gap-3 border-b border-border bg-card px-4">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects, skills, pages…"
              aria-label="Search portfolio commands"
              className="h-14 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close search"
              className="inline-flex shrink-0 items-center rounded-md border border-border bg-muted/70 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              ESC
            </button>
          </div>
          <div role="listbox" aria-label="Portfolio search results" className="max-h-[min(55vh,420px)] overflow-y-auto bg-card p-2">
            {filtered.length ? filtered.map((command, index) => {
              const Icon = command.Icon || (command.group === 'Skill' ? GraduationCap : ArrowUpRight);
              return (
                <button key={`${command.group}-${command.label}-${index}`} type="button" role="option" aria-selected="false" onClick={() => openCommand(command)} className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-accent focus-visible:bg-accent">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground"><Icon className="h-4 w-4" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-foreground">{command.label}</span>
                    <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{command.description || command.group}</span>
                  </span>
                  <span className="shrink-0 text-[9px] font-medium uppercase tracking-wide text-muted-foreground">{command.group}</span>
                </button>
              );
            }) : <p className="px-3 py-10 text-center text-sm text-muted-foreground">No matching projects, skills or pages.</p>}
          </div>
          <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-[10px] text-muted-foreground">
            <span>Search the portfolio</span>
            <span className="inline-flex items-center gap-1"><Command className="h-3 w-3" /> K</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
