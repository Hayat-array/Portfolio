'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Github, Star } from 'lucide-react';
import { Section } from './section';

export function GithubActivity() {
  const [repositories, setRepositories] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github/activity', { signal: controller.signal })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('GitHub unavailable')))
      .then((data) => setRepositories(Array.isArray(data.repositories) ? data.repositories : []))
      .catch(() => setRepositories([]))
      .finally(() => setLoaded(true));
    return () => controller.abort();
  }, []);

  return (
    <Section id="github" className="scroll-mt-24 border-y border-border/70 bg-card/45 py-12 sm:py-14">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">Public activity</p>
            <h2 className="text-xl font-semibold tracking-[-0.03em]">Recent GitHub repositories</h2>
          </div>
          <Link href="https://github.com/Hayat-array" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary">View GitHub profile <ArrowUpRight className="h-3.5 w-3.5" /></Link>
        </div>

        {repositories.length ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {repositories.slice(0, 6).map((repository) => (
              <Link key={repository.url} href={repository.url} target="_blank" rel="noopener noreferrer" className="group min-w-0 rounded-xl border border-border bg-background p-4 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex min-w-0 items-center gap-2 text-xs font-semibold text-foreground"><Github className="h-4 w-4 shrink-0 text-muted-foreground" /><span className="truncate">{repository.name}</span></span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </div>
                {repository.description && <p className="mt-2 line-clamp-2 min-h-9 text-[11px] leading-5 text-muted-foreground">{repository.description}</p>}
                <div className="mt-3 flex items-center gap-3 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><i aria-hidden="true" className="h-2 w-2 rounded-full bg-primary/70" />{repository.language}</span>
                  {repository.stars > 0 && <span className="inline-flex items-center gap-1"><Star className="h-3 w-3" />{repository.stars}</span>}
                  {repository.updatedAt && <span className="ml-auto">Updated {new Date(repository.updatedAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-border bg-background px-4 py-4 text-xs text-muted-foreground" aria-live="polite">
            {loaded ? 'GitHub activity is unavailable right now. The profile link above remains available.' : 'Loading public repository activity…'}
          </div>
        )}
      </div>
    </Section>
  );
}
