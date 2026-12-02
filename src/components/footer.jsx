import Link from "next/link";
import { Github, Linkedin, Instagram, Mail, Phone, Globe, Code2, Link2, Youtube, Send } from "lucide-react";
import { FaXTwitter, FaWhatsapp, FaDiscord } from "react-icons/fa6";
import { Button } from "./ui/button";
import { DEFAULT_CONTACT } from "@/lib/default-data";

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
  const phone = c.phone || "";
  const email = c.email || "";
  const footerName = c.footerName || DEFAULT_CONTACT.footerName;

  const builtInSocials = [
    { key: "github", label: "GitHub", url: c.githubUrl, Icon: Github },
    { key: "linkedin", label: "LinkedIn", url: c.linkedinUrl, Icon: Linkedin },
    { key: "instagram", label: "Instagram", url: c.instagramUrl, Icon: Instagram },
    { key: "twitter", label: "X / Twitter", url: c.twitterUrl, Icon: FaXTwitter },
    { key: "youtube", label: "YouTube", url: c.youtubeUrl, Icon: Youtube },
    { key: "leetcode", label: "LeetCode", url: c.leetcodeUrl, Icon: Code2 },
    { key: "whatsapp", label: "WhatsApp", url: c.whatsappUrl, Icon: FaWhatsapp },
    { key: "telegram", label: "Telegram", url: c.telegramUrl, Icon: Send },
    { key: "discord", label: "Discord", url: c.discordUrl, Icon: FaDiscord },
    { key: "website", label: "Website", url: c.websiteUrl, Icon: Globe },
  ].filter((item) => Boolean(item.url && item.url.trim()));

  const customLinks = Array.isArray(c.customLinks)
    ? c.customLinks.filter((item) => item?.url && item.url.trim())
    : [];

  return (
    <footer className="bg-card border-t border-border/20">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full">
          {/* Left: Contact Info - Stacked Vertically */}
          <div className="flex flex-col items-center md:items-start gap-1 text-sm text-muted-foreground">
            {phone && (
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:text-foreground transition-all duration-300 group">
                <Phone className="h-4 w-4 transition-transform group-hover:scale-110" />
                <span className="opacity-80 group-hover:opacity-100">{phone}</span>
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-foreground transition-all duration-300 group">
                <Mail className="h-4 w-4 transition-transform group-hover:scale-110" />
                <span className="opacity-80 group-hover:opacity-100">{email}</span>
              </a>
            )}
          </div>

          {/* Center: Copyright */}
          <div className="flex-1 flex justify-center">
            <p className="text-sm text-muted-foreground whitespace-nowrap">
              &copy; {new Date().getFullYear()} {footerName}. All rights reserved.
            </p>
          </div>

          {/* Right: Social Icons & Custom Websites */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {builtInSocials.map(({ key, label, url, Icon }) => (
              <Button
                key={key}
                variant="ghost"
                size="icon"
                asChild
                className="h-9 w-9 rounded-full hover:bg-white/5"
                title={label}
              >
                <Link href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon className="h-[1.1rem] w-[1.1rem]" />
                </Link>
              </Button>
            ))}

            {customLinks.map((item, idx) => {
              const Icon = customIconMap[item.icon] || Globe;
              return (
                <Button
                  key={item.id || idx}
                  variant="outline"
                  size="sm"
                  asChild
                  className="h-8 rounded-full px-3 text-xs gap-1.5"
                  title={item.label}
                >
                  <Link href={item.url} target="_blank" rel="noopener noreferrer">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </Link>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
