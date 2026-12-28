'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Coffee,
  Code2,
  Cpu,
  FileText,
  FolderKanban,
  Github,
  GraduationCap,
  Home,
  LayoutGrid,
  Mail,
  Menu,
  Shield,
  UserRound,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './theme-toggle';
import { CommandPalette } from './CommandPalette';

const navLinks = [
  { href: '/#home', id: 'home', label: 'Home', Icon: Home },
  { href: '/#projects', id: 'projects', label: 'Projects', Icon: FolderKanban },
  { href: '/#experience', id: 'experience', label: 'Experience', Icon: BriefcaseBusiness },
  { href: '/#skills', id: 'skills', label: 'Skills', Icon: Cpu },
  { href: '/#journey', id: 'journey', label: 'Journey', Icon: GraduationCap },
  { href: '/#about', id: 'about', label: 'About', Icon: UserRound },
  { href: '/#contact', id: 'contact', label: 'Contact', Icon: Mail },
];

const moreLinks = [
  { href: '/#certificates', label: 'Certificates', Icon: BookOpen },
  { href: '/#journey', label: 'Academic results', Icon: GraduationCap },
  { href: '/blogs', label: 'Blogs', Icon: BookOpen },
  { href: '/resumes', label: 'Resume library', Icon: FileText },
  { href: '/support', label: 'Sponsor a 2 AM Commit', Icon: Coffee },
  { href: '/chat', label: 'Private chat', Icon: Shield },
  { href: '/#skills', label: 'Coding profiles', Icon: Code2 },
  { href: 'https://github.com/Hayat-array', label: 'GitHub profile', Icon: Github, external: true },
];

function HeaderLink({ item, active, onClick, mobile = false }) {
  const Icon = item.Icon;
  const activeClass = mobile
    ? active
      ? 'bg-primary/10 text-foreground font-semibold'
      : 'text-muted-foreground hover:bg-accent hover:text-foreground'
    : active
      ? 'bg-gradient-to-r from-[#8400ff]/16 to-[#d400ff]/16 text-foreground shadow-[inset_0_0_0_1px_rgba(132,0,255,0.34)] dark:from-[#a855f7]/26 dark:to-[#e879f9]/22 dark:shadow-[inset_0_0_0_1px_rgba(232,121,249,0.4)]'
      : 'text-muted-foreground hover:bg-muted/85 hover:text-foreground';

  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={active ? 'location' : undefined}
      className={cn(
        'group relative inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40',
        mobile
          ? 'min-h-10 w-full justify-start gap-3 rounded-lg px-3 text-[14px]'
          : 'min-w-[58px] flex-col gap-1 rounded-xl px-2.5 py-1.5',
        activeClass,
      )}
    >
      {Icon ? (
        <Icon
          aria-hidden="true"
          className={cn(
            'h-4 w-4 shrink-0 transition-transform duration-150',
            !mobile && 'group-hover:scale-110',
            !mobile && active && 'text-primary',
          )}
        />
      ) : null}
      <span className={cn(mobile ? '' : 'text-[10px] font-medium leading-none tracking-[0.01em]')}>
        {item.label}
      </span>
    </Link>
  );
}

export function Header({ projects = [], blogs = [], skills = [] }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (pathname !== '/') return undefined;
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-22% 0px -66% 0px', threshold: [0, 0.15, 0.35, 0.65] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const linkIsActive = (item) => item.id === 'admin'
    ? pathname?.startsWith('/admin')
    : pathname === '/' && activeSection === item.id;

  return (
    <header className={cn(
      'sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-xl transition-shadow',
      scrolled && 'shadow-[0_5px_18px_-18px_rgba(20,23,42,0.55)]',
    )}>
      <div className="mx-auto flex h-[72px] w-full max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 xl:px-7">
        <Link href="/#home" className="flex shrink-0 items-center gap-2.5 rounded-md" aria-label="Hayat Ali portfolio home">
          <img src="/favico.png" alt="" className="h-7 w-7 rounded-full object-cover" />
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">Hayat Ali</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 rounded-2xl border border-border/75 bg-card/80 p-1 shadow-[0_8px_24px_-16px_rgba(132,0,255,0.25)] backdrop-blur-md xl:flex"
        >
          {navLinks.map((item) => (
            <HeaderLink key={item.id} item={item} active={linkIsActive(item)} />
          ))}
          {mounted ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="More links"
                  className="group relative inline-flex min-w-[54px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl px-2.5 py-1.5 text-muted-foreground transition-colors duration-200 hover:bg-muted/85 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  <LayoutGrid aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-110" />
                  <span className="text-[10px] font-medium leading-none tracking-[0.01em]">More</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-xl border-border bg-popover p-1.5 shadow-xl">
                <DropdownMenuLabel className="px-2.5 pb-1 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Explore</DropdownMenuLabel>
                {moreLinks.slice(0, 4).map(({ href, label, Icon, external }) => (
                  <DropdownMenuItem key={label} asChild className="rounded-lg">
                    <Link href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                      <Icon className="h-4 w-4 text-muted-foreground" />{label}
                      {external && <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" />}
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                {moreLinks.slice(4).map(({ href, label, Icon, external }) => (
                  <DropdownMenuItem key={label} asChild className="rounded-lg">
                    <Link href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                      <Icon className="h-4 w-4 text-muted-foreground" />{label}
                      {external && <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" />}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <button
              type="button"
              aria-label="More links"
              className="group relative inline-flex min-w-[54px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl px-2.5 py-1.5 text-muted-foreground"
            >
              <LayoutGrid aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span className="text-[10px] font-medium leading-none tracking-[0.01em]">More</span>
            </button>
          )}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <CommandPalette projects={projects} blogs={blogs} skills={skills} />
          <Link
            href="/support"
            aria-label="Fuel the Code — buy a coffee"
            className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#efd9a8] bg-[#fff6e4] px-3 text-[11px] font-semibold text-[#8a5c16] transition-all hover:-translate-y-0.5 hover:bg-[#ffefcf] dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/50"
          >
            <Coffee className="h-3.5 w-3.5 shrink-0" />
            <span>Fuel the Code</span>
          </Link>
          <Link href="/resumes" className="button-primary inline-flex h-10 items-center whitespace-nowrap rounded-xl px-4 text-xs font-semibold text-white">
            Resume
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex shrink-0 items-center gap-1 xl:hidden">
          <CommandPalette projects={projects} blogs={blogs} skills={skills} />
          <Link
            href="/support"
            aria-label="Fuel the Code — buy a coffee"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#efd9a8] bg-[#fff6e4] text-[#8a5c16] transition-colors hover:bg-[#ffefcf] dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200 sm:w-auto sm:gap-1.5 sm:rounded-xl sm:px-2.5"
          >
            <Coffee className="h-4 w-4 shrink-0" />
            <span className="hidden text-[11px] font-semibold sm:inline">Coffee</span>
          </Link>
          <Link href="/resumes" aria-label="View resume" className="button-primary hidden h-9 items-center whitespace-nowrap rounded-xl px-3 text-xs font-semibold text-white sm:inline-flex">Resume</Link>
          <ThemeToggle />
          {mounted ? (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}>
                  {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[min(88vw,370px)] overflow-y-auto border-l border-border bg-background px-5">
                <SheetTitle className="mb-2 mt-7 flex items-center gap-2 text-left">
                  <img src="/favico.png" alt="" className="h-7 w-7 rounded-full" />
                  Hayat Ali
                </SheetTitle>
                <p className="mb-5 text-xs text-muted-foreground">Portfolio navigation</p>
                <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                  {navLinks.map((item) => (
                    <HeaderLink key={item.id} item={item} active={linkIsActive(item)} mobile onClick={closeMobileMenu} />
                  ))}
                </nav>
                <div className="my-4 border-t border-border" />
                <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">More</p>
                <nav aria-label="More portfolio links" className="flex flex-col gap-1">
                  {moreLinks.map(({ href, label, Icon, external }) => (
                    <Link key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} onClick={closeMobileMenu} className="inline-flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                      <Icon className="h-4 w-4" />{label}
                      {external && <ArrowUpRight className="ml-auto h-3.5 w-3.5" />}
                    </Link>
                  ))}
                </nav>
                <div className="my-4 border-t border-border" />
                <Link href="/support" onClick={closeMobileMenu} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#efd9a8] bg-[#fff6e4] px-4 text-sm font-semibold text-[#8a5c16] dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
                  <Coffee className="h-4 w-4" /> Sponsor a 2 AM Commit
                </Link>
                <Link href="/resumes" onClick={closeMobileMenu} className="button-primary mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white">
                  <FileText className="h-4 w-4" /> View resume
                </Link>
              </SheetContent>
            </Sheet>
          ) : (
            <Button variant="ghost" size="icon" aria-label="Open navigation menu">
              <Menu className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
