import Link from 'next/link';
import { ArrowLeft, Compass, FolderKanban, Home, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-16 text-center">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[28rem]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#8400ff]/12 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-12 h-72 w-72 rounded-full bg-[#d400ff]/12 blur-3xl" />

      <div className="relative w-full max-w-lg rounded-3xl border border-border bg-card/90 p-7 shadow-[0_24px_60px_-28px_rgba(132,0,255,0.35)] backdrop-blur-md sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8400ff]/25 bg-gradient-to-br from-[#6366f1]/15 via-[#8400ff]/15 to-[#d400ff]/15">
          <Compass className="h-7 w-7 text-primary" aria-hidden="true" />
        </div>

        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          Error 404
        </p>

        <h1 className="mt-2 font-headline text-6xl font-bold tracking-[-0.06em] sm:text-7xl">
          <span className="brand-text-gradient">404</span>
        </h1>

        <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
          Page not found
        </h2>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist, was moved, or is temporarily unavailable.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="button-primary rounded-xl px-5 text-white">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" /> Return Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-xl px-5">
            <Link href="/#projects">
              <FolderKanban className="mr-2 h-4 w-4" /> View Projects
            </Link>
          </Button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-border/70 pt-5 text-xs text-muted-foreground">
          <Link href="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-primary">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to portfolio
          </Link>
          <Link href="/#contact" className="inline-flex items-center gap-1.5 transition-colors hover:text-primary">
            <Mail className="h-3.5 w-3.5" /> Contact me
          </Link>
        </div>
      </div>
    </main>
  );
}
