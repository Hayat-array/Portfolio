import { ArrowUpRight, BrainCircuit, Code2, PanelsTopLeft } from 'lucide-react';
import { DEFAULT_ABOUT } from '@/lib/default-data';

const focusAreas = [
  { title: 'AI & data', detail: 'Models, document workflows and data exploration', Icon: BrainCircuit },
  { title: 'Full-stack', detail: 'Applications that connect interfaces and APIs', Icon: PanelsTopLeft },
  { title: 'Software craft', detail: 'Clear, useful experiences built around real needs', Icon: Code2 },
];

export function AboutSection({ about }) {
  const heading = about?.heading || DEFAULT_ABOUT.heading;
  const paragraphs = about?.paragraphs?.length ? about.paragraphs : DEFAULT_ABOUT.paragraphs;
  const closingLine = about?.closingLine || DEFAULT_ABOUT.closingLine;

  return (
    <section id="about" className="scroll-mt-24 border-y border-border/70 bg-card/45 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">About</p>
          <h2 className="font-headline text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{heading}</h2>
          <div className="mt-6 space-y-4">
            {paragraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 24)}`} className={index === 0 ? 'text-[16px] leading-8 text-foreground sm:text-[18px]' : 'text-sm leading-7 text-muted-foreground sm:text-[15px]'}>
                {paragraph}
              </p>
            ))}
          </div>
          {closingLine && <p className="mt-6 inline-flex items-center gap-2 border-l-2 border-primary pl-4 text-sm font-semibold text-foreground">{closingLine}<ArrowUpRight className="h-4 w-4 text-primary" /></p>}
        </div>

        <aside className="self-center rounded-2xl border border-border bg-background p-5 sm:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Areas I’m exploring</p>
          <div className="mt-4 divide-y divide-border">
            {focusAreas.map(({ title, detail, Icon }) => (
              <div key={title} className="flex gap-3 py-4 first:pt-1 last:pb-1">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-4 w-4" /></span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
