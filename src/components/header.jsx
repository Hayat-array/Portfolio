'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import {
  Menu, X,
  Home, Code, Folder, Award,
  User, FileText, MessageCircle,
  Mail, Shield, BookOpen, Coffee
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './theme-toggle';

// ✅ Nav Links with labels + icons
const navLinks = [
  { href: '/#home', label: 'Home', icon: Home },
  { href: '/#skills', label: 'Skills', icon: Code },
  { href: '/#projects', label: 'Projects', icon: Folder },
  { href: '/#resume-tool', label: 'Certificates', icon: Award },
  { href: '/#about', label: 'About', icon: User },
  { href: '/blogs', label: 'Blogs', icon: BookOpen },
  { href: '/resumes', label: 'Resumes', icon: FileText },
  { href: '/chat', label: 'Chat', icon: MessageCircle },
  { href: '/#contact', label: 'Contact', icon: Mail },
  { href: '/admin/login', label: 'Admin', icon: Shield },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // ✅ NavLink with animation
  const NavLink = ({ href, label, icon: Icon, isMobile = false }) => (
    <Link
      href={href}
      onClick={() => isMobile && setMobileMenuOpen(false)}
      className={cn(
        'relative group flex items-center justify-center rounded-xl',
        'transition-all duration-300',
        'hover:bg-accent/60',
        'h-10 w-10'
      )}
    >
      {/* Icon */}
      {Icon && (
        <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
      )}

      {/* 🔥 Animated Tooltip */}
      {!isMobile && (
        <span
          className="
          absolute top-12 left-1/2 -translate-x-1/2
          px-3 py-1.5 text-xs rounded-md
          bg-black text-white shadow-lg

          opacity-0 scale-75 translate-y-2
          group-hover:opacity-100
          group-hover:scale-100
          group-hover:translate-y-0

          transition-all duration-300 ease-out
          whitespace-nowrap
        "
        >
          {label}
        </span>
      )}
    </Link>
  );

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
    >
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-3 items-center h-16 gap-4">

          {/* 🔹 Logo */}
          <div className="flex items-center justify-start">
            <Link
              href="/#home"
              className="flex items-center gap-2 text-lg font-bold text-foreground hover:text-primary transition-colors"
            >
              <img className="w-8 h-8" src="/favico.png" alt="Logo" />
              <span className="hidden sm:inline">Portfolio</span>
            </Link>
          </div>

          {/* 🔹 Desktop Nav */}
          <nav className="hidden md:flex items-center justify-center gap-2">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>

          {/* 🔹 Mobile Title */}
          <div className="flex md:hidden items-center justify-center">
            <span className="text-sm font-semibold text-foreground/80">
              Portfolio
            </span>
          </div>

          {/* 🔹 Right Section */}
          <div className="flex items-center justify-end gap-2">
            <Link
              href="/#support"
              title="Great code runs on midnight coffee — spark the next commit ✨"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-gradient-to-r from-amber-500/15 via-primary/15 to-violet-500/15 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm transition-all duration-300 hover:scale-105 hover:border-amber-500/70 hover:shadow-md hover:shadow-amber-500/20 whitespace-nowrap"
            >
              <Coffee className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="hidden lg:inline">Sponsor a 2 AM Commit</span>
              <span className="lg:hidden">2 AM Fuel</span>
            </Link>

            <ThemeToggle />

            {/* 📱 Mobile Menu */}
            <div className="md:hidden">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    {mobileMenuOpen ? (
                      <X className="w-6 h-6" />
                    ) : (
                      <Menu className="w-6 h-6" />
                    )}
                  </Button>
                </SheetTrigger>

                <SheetContent side="right" className="w-[280px]">
                  <SheetTitle className="sr-only">
                    Mobile Menu
                  </SheetTitle>

                  <nav className="flex flex-col pt-8 space-y-3">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition"
                      >
                        <link.icon className="w-5 h-5" />
                        {link.label}
                      </Link>
                    ))}
                    <Link
                      href="/#support"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 mt-2 rounded-lg border border-amber-500/40 bg-gradient-to-r from-amber-500/15 to-primary/15 font-semibold text-sm hover:border-amber-500/70 transition"
                    >
                      <Coffee className="w-5 h-5 text-amber-500 shrink-0" />
                      Sponsor a 2 AM Commit
                    </Link>
                  </nav>

                </SheetContent>
              </Sheet>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}
