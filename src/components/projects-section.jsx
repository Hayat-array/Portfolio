'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, ExternalLink, Github, Search } from 'lucide-react';
import { Section } from './section';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ProjectImageCarousel } from './ProjectImageCarousel';
import { cn } from '@/lib/utils';
import { getPublicRepositoryUrl } from '@/lib/repository-audit';

const featuredOrder = [
  'neuroguard-ai',
  'datapilot-ai',
  'docmind-rag',
  'ai-assistant-hey-hayat',
  'al-mukammal-ecommerce',
  'foodrush-delivery',
  'pdf-summarizer',
  'digital-portfolio-engine',
];

function getProjectLinks(project) {
  const github = getPublicRepositoryUrl(project.id);
  const live = project.liveUrl || project.website || (project.link && !project.link.includes('github.com') ? project.link : '');
  return { github, live };
}

export function ProjectsSection({ projects = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeTechnology, setActiveTechnology] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllProjects, setShowAllProjects] = useState(false);

  const orderedProjects = useMemo(() => {
    const rank = new Map(featuredOrder.map((id, index) => [id, index]));
    return [...projects].sort((a, b) => (rank.get(a.id) ?? 100) - (rank.get(b.id) ?? 100));
  }, [projects]);

  const categories = useMemo(() => {
    const values = orderedProjects.map((project) => project.category).filter(Boolean);
    return ['All', ...new Set(values)];
  }, [orderedProjects]);

  const technologies = useMemo(() => {
    const counts = new Map();
    orderedProjects.forEach((project) => (project.tags || []).forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1)));
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 7)
      .map(([tag]) => tag);
  }, [orderedProjects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return orderedProjects.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      const matchesTechnology = !activeTechnology || project.tags?.includes(activeTechnology);
      const searchable = `${project.title || ''} ${project.description || ''} ${(project.tags || []).join(' ')}`.toLowerCase();
      return matchesCategory && matchesTechnology && (!query || searchable.includes(query));
    });
  }, [activeCategory, activeTechnology, orderedProjects, searchQuery]);

  const visibleProjects = showAllProjects ? filteredProjects : filteredProjects.slice(0, 6);

  return (
    <Section id="projects" className="scroll-mt-24 fade-in-up">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Selected work</p>
            <h2 className="font-headline text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Projects I’ve built</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">A selection of experiments and applications across AI, data and full-stack engineering.</p>
          </div>
          <label className="relative block w-full sm:max-w-[280px]">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              type="search"
              placeholder="Search projects or tools"
              aria-label="Search projects or technologies"
              className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm text-foreground outline-none transition focus:border-primary/50 focus:ring-2 focus:ring-primary/15 placeholder:text-muted-foreground"
            />
          </label>
        </div>

        <div className="mb-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => { setActiveCategory(category); setShowAllProjects(false); }}
              className={cn(
                'shrink-0 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors',
                activeCategory === category ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground',
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mb-7 flex flex-wrap items-center gap-2" aria-label="Filter projects by technology">
          <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Tech</span>
          {technologies.map((technology) => (
            <button
              key={technology}
              type="button"
              aria-pressed={activeTechnology === technology}
              onClick={() => { setActiveTechnology((current) => current === technology ? '' : technology); setShowAllProjects(false); }}
              className={cn(
                'rounded-full px-2.5 py-1 text-[11px] transition-colors',
                activeTechnology === technology ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-300/20 dark:text-indigo-200' : 'bg-muted text-muted-foreground hover:text-foreground',
              )}
            >
              {technology}
            </button>
          ))}
          {activeTechnology && <button type="button" onClick={() => setActiveTechnology('')} className="ml-1 text-[11px] font-medium text-primary hover:underline">Clear</button>}
        </div>

        {visibleProjects.length ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project, index) => {
              const { github, live } = getProjectLinks(project);
              const detailHref = project.id ? `/projects/${encodeURIComponent(project.id)}` : '/#projects';
              return (
                <article
                  key={project.id || project.title}
                  id={project.id ? `project-${project.id}` : undefined}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[#8400ff]/45 hover:shadow-[0_18px_36px_-26px_rgba(132,0,255,0.4)]"
                  style={{ animationDelay: `${index * 45}ms` }}
                >
                  <div className="relative overflow-hidden border-b border-border bg-muted">
                    <ProjectImageCarousel images={project.images} image={project.image} title={project.title} aiHint={project.aiHint} />
                    {project.category && <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-slate-700 shadow-sm backdrop-blur">{project.category}</span>}
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.02em] text-foreground">{project.title}</h3>
                      <Link href={detailHref} className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/8 px-2 py-1 text-[9px] font-semibold uppercase tracking-wide text-primary"><BookOpen className="h-3 w-3" /> Details</Link>
                    </div>
                    <p className="mt-2.5 line-clamp-3 text-[13px] leading-6 text-muted-foreground">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {(project.tags || []).slice(0, 4).map((tag) => <Badge key={tag} variant="secondary" className="rounded-md px-2 py-1 text-[10px] font-medium">{tag}</Badge>)}
                      {(project.tags?.length || 0) > 4 && <span className="inline-flex items-center px-1 text-[10px] text-muted-foreground">+{project.tags.length - 4}</span>}
                    </div>
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                      {live && (
                        <Button asChild size="sm" className="button-primary h-9 rounded-lg px-3.5 text-xs text-white">
                          <Link href={live} target="_blank" rel="noopener noreferrer">Live preview <ExternalLink className="ml-1.5 h-3.5 w-3.5" /></Link>
                        </Button>
                      )}
                      <Button asChild size="sm" variant="outline" className="h-9 rounded-lg px-3.5 text-xs hover:border-[#8400ff]/45 hover:text-primary">
                        <Link href={detailHref}>Behind the Code <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" /></Link>
                      </Button>
                      {github && (
                        <Link href={github} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} source on GitHub`} className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary">
                          <Github className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/60 px-5 py-14 text-center">
            <p className="text-sm font-medium text-foreground">No projects match this search.</p>
            <p className="mt-1 text-xs text-muted-foreground">Try another keyword or clear the selected technology filter.</p>
          </div>
        )}

        {filteredProjects.length > 6 && (
          <div className="mt-8 text-center">
            <Button type="button" variant="outline" className="rounded-xl px-5" onClick={() => setShowAllProjects((current) => !current)}>
              {showAllProjects ? 'Show featured projects' : `Browse all ${filteredProjects.length} projects`}
            </Button>
          </div>
        )}
      </div>
    </Section>
  );
}
