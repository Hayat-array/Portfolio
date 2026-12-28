'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Trophy,
} from 'lucide-react';
import { FaCode } from 'react-icons/fa6';
import { Section } from './section';

const fallbackRoles = [
  'Machine Learning Engineer',
  'AI Application Developer',
  'Full-Stack Developer',
  'Data Science Enthusiast',
  'Python Developer',
  'Software Engineer',
];

export function HeroSection({ hero, contact = {}, highlights = {} }) {
  const displayName = hero?.name || 'Hayat Ali';
  const tagline = hero?.tagline || 'I build practical AI and full-stack applications, from machine learning dashboards to intelligent document assistants. My work combines data science, software engineering and user-focused design.';
  const avatarSrc = hero?.avatar || '/hayat.png';
  const roles = useMemo(() => {
    const values = Array.isArray(hero?.dynamicTexts) ? hero.dynamicTexts : [];
    const clean = values
      .map((value) => String(value || '').trim())
      .filter((value) => value && value.toLowerCase() !== displayName.toLowerCase());
    return clean.length ? clean : fallbackRoles;
  }, [hero?.dynamicTexts, displayName]);

  const socials = [
    { label: 'GitHub', href: contact.githubUrl || 'https://github.com/Hayat-array', Icon: Github },
    { label: 'LinkedIn', href: contact.linkedinUrl, Icon: Linkedin },
    { label: 'LeetCode', href: contact.leetcodeUrl, Icon: FaCode },
  ].filter((item) => item.href);

  return (
    <Section id="home" className="relative scroll-mt-20 overflow-hidden pb-12 pt-10 sm:pb-14 sm:pt-14 lg:pb-16 lg:pt-16">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[34rem]" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        fill="none"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] w-full opacity-[0.22] dark:opacity-[0.18]"
      >
        <path d="M120 80 L310 140 L520 75 L740 165 L980 95 L1120 180" stroke="url(#neural-grad)" strokeWidth="1" />
        <path d="M180 260 L390 210 L620 290 L860 220 L1060 300" stroke="url(#neural-grad)" strokeWidth="0.9" />
        <path d="M310 140 L390 210 M520 75 L620 290 M740 165 L860 220 M980 95 L1060 300" stroke="url(#neural-grad)" strokeWidth="0.7" />
        <circle cx="310" cy="140" r="3" fill="#8400ff" />
        <circle cx="520" cy="75" r="2.5" fill="#d400ff" />
        <circle cx="740" cy="165" r="3" fill="#6366f1" />
        <circle cx="980" cy="95" r="3" fill="#d400ff" />
        <circle cx="390" cy="210" r="2.5" fill="#6366f1" />
        <circle cx="620" cy="290" r="2.5" fill="#8400ff" />
        <circle cx="860" cy="220" r="3" fill="#d400ff" />
        <defs>
          <linearGradient id="neural-grad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366f1" stopOpacity="0.2" />
            <stop offset="0.5" stopColor="#8400ff" stopOpacity="0.7" />
            <stop offset="1" stopColor="#d400ff" stopOpacity="0.25" />
          </linearGradient>
        </defs>
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-10 h-96 w-96 rounded-full bg-[#d400ff]/12 blur-3xl dark:bg-[#d400ff]/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-[#8400ff]/10 blur-3xl dark:bg-[#8400ff]/10" />

      <div className="relative mx-auto grid w-full max-w-[1160px] items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div className="order-1 max-w-[610px]">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-primary" />
              AI / ML <span className="text-muted-foreground">·</span> Software Engineering
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/30 bg-[#22c55e]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#15803d] dark:text-[#4ade80]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
              {hero?.availability || 'Open to Opportunities'}
            </span>
          </div>

          <h1 className="font-headline text-[3.2rem] font-semibold leading-[0.98] tracking-[-0.06em] text-foreground sm:text-6xl lg:text-[4.35rem]">
            {displayName}
          </h1>

          <RoleHeadline roles={roles} />

          <p className="mt-5 max-w-[570px] text-[15px] leading-7 text-muted-foreground sm:text-[17px] sm:leading-[1.75]">
            {tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {!contact.hideViewProjects && (
              <Link href={hero?.primaryCtaHref || '/#projects'} className="button-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold">
                {hero?.primaryCtaLabel || 'View Projects'}
                <ArrowDownRight className="h-4 w-4" />
              </Link>
            )}
            {!contact.hideResume && (
              <Link href={hero?.secondaryCtaHref || '/resumes'} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent">
                {hero?.secondaryCtaLabel || 'Resume'}
              </Link>
            )}
            {!contact.hideContactBtn && (
              <Link href="/#contact" className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">
                Contact <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
            <div className="flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${label} profile`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-[17px] w-[17px]" />
                </a>
              ))}
              {contact.email && (
                <a href={`mailto:${contact.email}`} aria-label="Email Hayat Ali" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary">
                  <Mail className="h-[17px] w-[17px]" />
                </a>
              )}
            </div>
            <span className="h-5 w-px bg-border" />
            <p className="text-xs font-medium tracking-wide text-muted-foreground sm:text-[13px]">
              Final-year B.Tech CSE <span className="px-1 text-border">·</span> JECRC Foundation
            </p>
          </div>
        </div>

        <div className="order-2 mx-auto w-full max-w-[385px] pb-6 sm:pb-2 lg:justify-self-end">
          <div className="portrait-stage relative mx-auto aspect-[390/410] w-[min(100%,375px)]">
            <div aria-hidden="true" className="absolute -right-3 -top-3 h-24 w-24 rounded-tr-[30px] border-r-2 border-t-2 border-[#d400ff]/60 dark:border-[#e879f9]/55" />
            <div aria-hidden="true" className="absolute -bottom-3 -left-3 h-24 w-24 rounded-bl-[30px] border-b-2 border-l-2 border-[#8400ff]/60 dark:border-[#a855f7]/55" />

            <div className="relative h-full overflow-hidden rounded-[25px] border border-[#8400ff]/15 bg-[#e7e3db] shadow-[0_26px_65px_-28px_rgba(132,0,255,0.34)] dark:border-white/10 dark:bg-slate-900">
              <Image
                src={avatarSrc}
                alt={`${displayName}, portfolio portrait`}
                fill
                priority
                sizes="(max-width: 640px) 88vw, (max-width: 1024px) 390px, 390px"
                className="object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.025]"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#101727]/80 via-[#101727]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <p className="text-sm font-semibold tracking-wide">{displayName}</p>
                {!contact.hideLocation && <p className="mt-1 text-xs text-white/80">Makrana, Rajasthan</p>}
              </div>
            </div>

            <Link href="/#journey" className="portrait-badge absolute left-0 top-9 z-10 rounded-xl border border-border/90 bg-card/95 px-3.5 py-3 shadow-lg shadow-slate-900/10 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl sm:-left-9">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Academic</span>
              <span className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-foreground"><GraduationCap className="h-4 w-4 text-primary" /> {highlights.cgpa || '9.11'} CGPA</span>
            </Link>

            <Link href="/#experience" className="portrait-badge absolute -bottom-5 right-0 z-10 rounded-xl border border-border/90 bg-card/95 px-3.5 py-3 shadow-lg shadow-slate-900/10 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl sm:-right-5">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{highlights.awardOrganization || 'Hack Arya Verse 2.0'}</span>
              <span className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-foreground sm:text-sm"><Trophy className="h-3.5 w-3.5 text-amber-600" /> {highlights.awardLabel || 'Third Place · NeuroGuardAI'}</span>
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

function RoleHeadline({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(() => roles[0] || 'Machine Learning Engineer');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(roles[0]);
      return undefined;
    }

    const currentRole = roles[roleIndex % roles.length];
    const complete = text === currentRole;
    const empty = text.length === 0;
    const delay = complete && !deleting ? 1600 : empty && deleting ? 300 : deleting ? 36 : 68;
    const timer = window.setTimeout(() => {
      if (complete && !deleting) setDeleting(true);
      else if (empty && deleting) {
        setDeleting(false);
        setRoleIndex((index) => (index + 1) % roles.length);
      } else setText(currentRole.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, roleIndex, roles, text]);

  return (
    <div className="mt-3 flex min-h-[2.35rem] items-center sm:min-h-[2.6rem]">
      <p
        className="inline-flex items-center whitespace-nowrap text-[1.25rem] font-semibold leading-tight tracking-[-0.025em] sm:text-[1.5rem]"
        aria-label={roles[roleIndex % roles.length]}
      >
        <span className="inline-block bg-gradient-to-r from-[#7c3aed] via-[#8400ff] to-[#d400ff] bg-clip-text text-transparent dark:from-[#c4b5fd] dark:via-[#d8b4fe] dark:to-[#f0abfc]">
          {text || '\u00A0'}
        </span>
        <span
          aria-hidden="true"
          className="role-cursor ml-1 inline-block h-[1.1em] border-l-2 border-[#8400ff] dark:border-[#e879f9]"
        />
      </p>
    </div>
  );
}
