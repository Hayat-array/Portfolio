import Link from 'next/link';
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, ExternalLink } from 'lucide-react';
import { Section } from './section';

function findCertificate(certificates, matcher) {
  return certificates.find((certificate) => matcher(`${certificate?.title || ''} ${certificate?.issuer || ''}`.toLowerCase()));
}

export function getPortfolioHighlights(studies = [], certificates = []) {
  const latestStudy = studies[0];
  const cgpaMatch = String(latestStudy?.description || '').match(/CGPA\s*[:=]\s*([0-9]+(?:\.[0-9]+)?)/i);
  const cgpa = latestStudy?.cgpa || cgpaMatch?.[1] || '9.11';
  const award = findCertificate(certificates, (text) => text.includes('hack arya verse 2.0') && text.includes('runner up'));
  const internship = findCertificate(certificates, (text) => text.includes('celebal') && text.includes('internship'));
  return {
    cgpa,
    awardOrganization: award ? 'Hack Arya Verse 2.0' : '',
    awardLabel: award ? 'Third Place · NeuroGuardAI' : '',
    award,
    internship,
  };
}

export function AchievementStrip({ highlights, expectedGraduation = '2027' }) {
  const items = [
    { label: 'Latest cumulative CGPA', value: `${highlights?.cgpa || '9.11'} / 10`, href: '/#journey' },
    { label: 'Expected graduation', value: expectedGraduation, href: '/#journey' },
    { label: 'Hack Arya Verse 2.0', value: highlights?.award ? 'Third place' : 'NeuroGuardAI', href: '/#experience' },
    { label: 'Industry experience', value: highlights?.internship ? 'Celebal · Data Science' : 'Data Science', href: '/#experience' },
  ];

  return (
    <div aria-label="Selected academic and professional milestones" className="mx-auto -mt-1 w-full max-w-[1160px] px-4 pb-9 sm:px-6 lg:pb-12">
      <div className="grid overflow-hidden rounded-2xl border border-border bg-card/90 shadow-[0_10px_30px_-28px_rgba(20,23,42,0.4)] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <Link
            key={item.label}
            href={item.href}
            className={`group flex min-h-[78px] flex-col justify-center px-5 py-4 transition-colors hover:bg-accent/65 sm:px-6 ${index === 1 ? 'border-t border-border sm:border-l sm:border-t-0' : ''
              } ${index === 2 ? 'border-t border-border lg:border-l lg:border-t-0' : ''
              } ${index === 3 ? 'border-t border-border sm:border-l lg:border-t-0' : ''
              }`}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{item.label}</span>
            <span className="mt-1.5 text-sm font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-primary">{item.value}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ExperienceSection({ certificates = [], highlights }) {
  const internship = highlights?.internship || findCertificate(certificates, (text) => text.includes('celebal') && text.includes('internship'));
  const award = highlights?.award || findCertificate(certificates, (text) => text.includes('hack arya verse 2.0') && text.includes('runner up'));

  return (
    <Section id="experience" className="scroll-mt-24 border-y border-border/70 bg-card/55">
      <div className="mx-auto max-w-[980px]">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Experience & recognition</p>
          <h2 className="font-headline text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Learning through real work</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">A small collection of verified experience and milestones connected to the projects I build.</p>
        </div>

        <div className="relative space-y-5 before:absolute before:bottom-8 before:left-[15px] before:top-8 before:w-px before:bg-border sm:before:left-[19px]">
          {internship && (
            <article className="relative grid gap-4 pl-10 sm:grid-cols-[150px_1fr] sm:gap-8 sm:pl-12">
              <span aria-hidden="true" className="absolute left-[9px] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-[3px] border-background bg-primary shadow-[0_0_0_1px_hsl(var(--primary))] sm:left-[13px]" />
              <div className="pt-0.5">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary"><CalendarDays className="h-3.5 w-3.5" /> 2026 · 2 months</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary"><BriefcaseBusiness className="h-4 w-4" /></div>
                    <h3 className="text-lg font-semibold tracking-[-0.02em]">Data Science Intern</h3>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">Celebal Technologies</p>
                  </div>
                  <span className="rounded-full border border-border bg-card px-3 py-1 text-[11px] font-medium text-muted-foreground">Internship</span>
                </div>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">{internship.description || 'Completed a two-month Data Science internship with Celebal Technologies.'}</p>
                <Link href="/#certificates" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                  View internship certificate <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          )}

          {award && (
            <article className="relative grid gap-4 pl-10 sm:grid-cols-[150px_1fr] sm:gap-8 sm:pl-12">
              <span aria-hidden="true" className="absolute left-[9px] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-[3px] border-background bg-amber-500 shadow-[0_0_0_1px_#d97706] sm:left-[13px]" />
              <div className="pt-0.5 text-xs font-semibold text-muted-foreground">Hack Arya Verse 2.0</div>
              <div className="rounded-2xl border border-border bg-background p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-300">Third place · NeuroGuardAI</p>
                <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em]">24-hour in-person national hackathon</h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{award.description || 'Presented the NeuroGuardAI prototype at Hack Arya Verse 2.0 and received third place.'}</p>
                <Link href="/#certificates" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                  View award certificate <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          )}
        </div>
      </div>
    </Section>
  );
}
