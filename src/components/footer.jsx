import Link from 'next/link';
import {
  Code2,
  Coffee,
  Github,
  Globe,
  Instagram,
  Link2,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { FaDiscord, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { DEFAULT_CONTACT } from '@/lib/default-data';

const customIconMap = {
  website: Globe,
  link: Link2,
  code: Code2,
  youtube: Youtube,
  twitter: FaXTwitter,
  discord: FaDiscord,
  whatsapp: FaWhatsapp,
  telegram: Send,
};

export function Footer({ contact }) {
  const c = { ...DEFAULT_CONTACT, ...(contact || {}) };
  const socials = [
    { label: 'GitHub', url: c.githubUrl, Icon: Github },
    { label: 'LinkedIn', url: c.linkedinUrl, Icon: Linkedin },
    { label: 'Instagram', url: c.instagramUrl, Icon: Instagram },
    { label: 'X / Twitter', url: c.twitterUrl, Icon: FaXTwitter },
    { label: 'YouTube', url: c.youtubeUrl, Icon: Youtube },
    { label: 'LeetCode', url: c.leetcodeUrl, Icon: Code2 },
    { label: 'WhatsApp', url: c.whatsappUrl, Icon: FaWhatsapp },
    { label: 'Telegram', url: c.telegramUrl, Icon: Send },
    { label: 'Discord', url: c.discordUrl, Icon: FaDiscord },
    { label: 'Website', url: c.websiteUrl, Icon: Globe },
  ].filter((item) => item.url && item.url.trim());
  const customLinks = Array.isArray(c.customLinks) ? c.customLinks.filter((item) => item?.url && item.url.trim()) : [];
  const quickLinks = [
    ['Projects', '/#projects'],
    ['Experience', '/#experience'],
    ['Skills', '/#skills'],
    ['About', '/#about'],
    ['Contact', '/#contact'],
    ['Resume', '/resumes'],
    ['Blogs', '/blogs'],
    ['Support', '/support'],
  ];

  return (
    <footer className="border-t border-border bg-card/75">
      <div className="mx-auto grid max-w-[1160px] gap-8 px-4 py-9 sm:px-6 md:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:py-11">
        <div>
          <Link href="/#home" className="inline-flex items-center gap-2.5" aria-label="Back to Hayat Ali portfolio home">
            <img src="/favico.png" alt="" className="h-7 w-7 rounded-full" />
            <span className="text-sm font-semibold tracking-[-0.02em] text-foreground">{c.footerName || 'Hayat Ali'}</span>
          </Link>
          <p className="mt-3 max-w-md text-xs leading-6 text-muted-foreground">AI, machine learning and software engineering work from Makrana, Rajasthan.</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            {c.email && <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"><Mail className="h-3.5 w-3.5" />{c.email}</a>}
            {c.phone && <a href={`tel:${c.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"><Phone className="h-3.5 w-3.5" />{c.phone}</a>}
            {!c.hideLocation && <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />Makrana, Rajasthan</span>}
          </div>
          {!c.hideSupport && (
            <Link
              href="/support"
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl border border-[#efd9a8] bg-[#fff6e4] px-3.5 text-xs font-semibold text-[#8a5c16] transition-colors hover:bg-[#ffefcf] dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/50"
            >
              <Coffee className="h-4 w-4" />
              <span>Sponsor a 2 AM Commit</span>
            </Link>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr] md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">Explore</p>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-2">
              {quickLinks.map(([label, href]) => <Link key={label} href={href} className="text-xs text-muted-foreground transition-colors hover:text-foreground">{label}</Link>)}
            </nav>
          </div>
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">Find me online</p>
            <div className="flex flex-wrap gap-1.5">
              {socials.map(({ label, url, Icon }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              {customLinks.map((item, index) => {
                const Icon = customIconMap[item.icon] || Globe;
                return <a key={item.id || index} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"><Icon className="h-4 w-4" /></a>;
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-2 px-4 py-3 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} {c.footerName || 'Hayat Ali'}. All rights reserved.</p>
          <p>Made for thoughtful engineering and useful software.</p>
        </div>
      </div>
    </footer>
  );
}
