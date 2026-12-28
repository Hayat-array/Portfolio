import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Github, Globe, Network } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Section } from '@/components/section';
import { NeuroGuardDeepDive } from '@/components/NeuroGuardDeepDive';
import { ProjectDeepDive } from '@/components/ProjectDeepDive';
import { getPublicRepositoryUrl, getRepositoryAudit } from '@/lib/repository-audit';
import { getPublicProjectsData, getSiteContentData } from '@/lib/portfolio-data';

export const dynamic = 'force-dynamic';

function ProjectFlowPreview({ title, audit }) {
  const nodes = Array.isArray(audit?.nodes) ? audit.nodes : [];
  if (!nodes.length) return null;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#8400ff]/25 bg-card p-5 shadow-[0_24px_60px_-28px_rgba(132,0,255,0.3)] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.1]"
        style={{ backgroundImage: 'radial-gradient(#8400ff 1px, transparent 1px)', backgroundSize: '18px 18px' }}
      />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-primary">
            <Network className="h-3.5 w-3.5" /> Architecture Diagram — {title}
          </p>
          <span className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[9px] text-muted-foreground">
            {nodes.length} VERIFIED LAYERS
          </span>
        </div>

        <div className="mt-5 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center lg:gap-1.5">
          {nodes.map(([name, technologies, layer], index) => (
            <div key={`${index}-${name}`} className="flex flex-1 flex-col items-center lg:flex-row">
              <div className="group flex w-full flex-col rounded-xl border border-border/90 bg-background/95 p-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8400ff]/55 hover:shadow-[0_12px_28px_-18px_rgba(132,0,255,0.45)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-5 items-center rounded-md bg-gradient-to-r from-[#6366f1]/15 via-[#8400ff]/15 to-[#d400ff]/15 px-1.5 font-mono text-[10px] font-bold text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {layer && (
                    <span className="truncate rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {layer}
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-xs font-semibold leading-4 text-foreground sm:text-[13px]">{name}</p>
                {technologies && (
                  <p className="mt-1 text-[10px] leading-4 text-muted-foreground">{technologies}</p>
                )}
              </div>
              {index < nodes.length - 1 && (
                <div className="flex shrink-0 items-center justify-center py-1 lg:px-1.5 lg:py-0">
                  <ArrowDown aria-hidden="true" className="h-4 w-4 text-primary/70 lg:hidden" />
                  <ArrowRight aria-hidden="true" className="hidden h-4 w-4 text-primary/70 lg:block" />
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-4 text-[10px] leading-4 text-muted-foreground">
          Static explanatory diagram of inspected repository layers. Does not display live runtime telemetry.
        </p>
      </div>
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const projects = await getPublicProjectsData();
  const project = projects.find((item) => String(item.id) === id);
  if (!project) return { title: 'Project not found | Hayat Ali' };
  const audit = getRepositoryAudit(project.id);
  return { title: `${project.title} | Hayat Ali`, description: audit.problem };
}

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  const [projects, siteContent] = await Promise.all([getPublicProjectsData(), getSiteContentData()]);
  const project = projects.find((item) => String(item.id) === id);
  if (!project) notFound();

  const audit = getRepositoryAudit(project.id);
  // Public source links are allowlisted from the repository audit. MongoDB/admin
  // values remain untouched and are never rendered as unverified repository URLs.
  const github = getPublicRepositoryUrl(project.id);
  const live = audit.liveUrl || '';
  const imageSrc = project.image || (Array.isArray(project.images) ? project.images[0] : '');
  const verifiedTags = [...new Set(audit.nodes.flatMap(([, technologies]) => technologies.split(',').map((item) => item.trim())))];
  const paletteProjects = projects.map(({ id: projectId, title, tags }) => ({ id: projectId, title, tags }));

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header projects={paletteProjects} />
      <main className="flex-1">
        <Section className="pb-12 pt-8 sm:pt-12">
          <div className="mx-auto max-w-[1080px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link href="/#projects" className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"><ArrowLeft className="h-4 w-4" />All projects</Link>
              <Link href={`/#case-study-${encodeURIComponent(project.id)}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary">View in homepage showcase <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
            <div className="mt-7 grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{project.category || 'Project'} · Repository case study</p>
                <h1 className="mt-3 font-headline text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl">{project.title}</h1>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">{audit.problem} {audit.solution}</p>
                <div className="mt-5 flex flex-wrap gap-2">{verifiedTags.map((tag) => <span key={tag} className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground">{tag}</span>)}</div>
                <div className="mt-7 flex flex-wrap gap-3">
                  {live && <a href={live} target="_blank" rel="noopener noreferrer" className="button-primary inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white">Live preview <Globe className="h-4 w-4" /><ArrowUpRight className="h-3.5 w-3.5" /></a>}
                  {github && <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition hover:border-[#8400ff]/50 hover:text-primary">Public source <Github className="h-4 w-4" /><ArrowUpRight className="h-3.5 w-3.5" /></a>}
                  {!github && <span className="inline-flex min-h-11 items-center rounded-xl border border-border bg-muted/50 px-4 text-xs text-muted-foreground">Public source not verified</span>}
                </div>
              </div>
              <div className="perspective-1000 group relative">
                {imageSrc ? (
                  <div className="overflow-hidden rounded-2xl border border-[#8400ff]/25 bg-card shadow-[0_24px_60px_-28px_rgba(132,0,255,0.4)] transition-transform duration-700 ease-out group-hover:scale-[1.02] group-hover:-rotate-y-12 group-hover:rotate-x-2">
                    <div className="flex items-center gap-1.5 border-b border-border/70 bg-muted/60 px-3.5 py-2 dark:bg-[#0d1120]">
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                      <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                      <span className="ml-2 truncate text-[10px] font-medium text-muted-foreground">{project.title}</span>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                      <Image
                        src={imageSrc}
                        alt={`${project.title} project preview`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 46vw"
                        className="object-contain object-center"
                      />
                      <div aria-hidden="true" className="pointer-events-none absolute -top-1/2 left-0 z-10 h-1/2 w-full bg-gradient-to-b from-transparent via-[#d400ff]/25 to-transparent opacity-0 group-hover:animate-scan group-hover:opacity-100" />
                    </div>
                  </div>
                ) : (
                  <ProjectFlowPreview title={project.title} audit={audit} />
                )}
              </div>
            </div>
          </div>
        </Section>

        <Section className="border-y border-border bg-card/45 py-12 sm:py-16">
          <div className="mx-auto max-w-[1080px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">Verified repository notes</p>
            <h2 className="mt-2 font-headline text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">How the pieces connect</h2>
            {imageSrc && (
              <div className="mt-6">
                <ProjectFlowPreview title={project.title} audit={audit} />
              </div>
            )}
            <div className="mt-8">
              {project.id === 'neuroguard-ai' ? <NeuroGuardDeepDive project={project} /> : <ProjectDeepDive project={project} audit={audit} />}
            </div>
          </div>
        </Section>
      </main>
      <Footer contact={siteContent.contact} />
    </div>
  );
}
