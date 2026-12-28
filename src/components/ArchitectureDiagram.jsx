'use client';

import { ArrowDown, ArrowRight, Network } from 'lucide-react';

/**
 * Clean, responsive visual architecture diagram rendered with zero heavy dependencies.
 * Matches Light / Dark / System themes and the portfolio violet–magenta accent palette.
 */
export function ArchitectureDiagram({ title = 'Architecture Diagram', subtitle, nodes = [] }) {
  if (!nodes.length) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Network className="h-5 w-5 text-primary" />
            <h2 className="font-headline text-2xl font-semibold tracking-[-0.03em]">{title}</h2>
          </div>
          {subtitle && (
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{subtitle}</p>
          )}
        </div>
        <span className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px] font-medium text-muted-foreground">
          {nodes.length} connected stages
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.1]"
          style={{
            backgroundImage: 'radial-gradient(#8400ff 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />

        <div className="relative flex flex-col items-stretch gap-2 lg:flex-row lg:items-center lg:gap-1.5">
          {nodes.map((node, idx) => (
            <div key={node.title} className="flex flex-1 flex-col items-center lg:flex-row">
              <div className="group flex w-full flex-col rounded-xl border border-border/90 bg-background/95 p-3.5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8400ff]/55 hover:shadow-[0_12px_28px_-18px_rgba(132,0,255,0.45)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-5 items-center rounded-md bg-gradient-to-r from-[#6d28d9]/15 to-[#d400ff]/15 px-1.5 font-mono text-[10px] font-bold text-primary">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {node.badge && <span className="truncate rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">{node.badge}</span>}
                </div>
                <p className="mt-2.5 text-xs font-semibold leading-4 text-foreground sm:text-[13px]">
                  {node.title}
                </p>
                {node.subtitle && (
                  <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                    {node.subtitle}
                  </p>
                )}
                {node.technologies?.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {node.technologies.map((technology) => (
                      <span key={technology} className="rounded-md border border-[#6366f1]/20 bg-gradient-to-r from-[#6366f1]/[0.08] via-[#8400ff]/[0.08] to-[#d400ff]/[0.08] px-1.5 py-0.5 font-mono text-[9px] leading-4 text-muted-foreground">{technology}</span>
                    ))}
                  </div>
                )}
              </div>

              {idx < nodes.length - 1 && (
                <div className="flex shrink-0 items-center justify-center py-1 lg:px-1.5 lg:py-0">
                  <ArrowDown aria-hidden="true" className="h-4 w-4 text-primary/70 lg:hidden" />
                  <ArrowRight aria-hidden="true" className="hidden h-4 w-4 text-primary/70 lg:block" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
