'use client';

import { useState } from 'react';
import { Settings2, Save, Loader2, Plus, Trash2, Globe, Link2, ShieldCheck, Eye, EyeOff, Search } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { DEFAULT_PRIVACY } from '@/lib/default-data';
import { FileUploadField } from './FileUploadField';

const PRIVACY_FIELDS = [
  ['showEmail', 'Public Email Address', 'Show email in Hero, Contact & Footer'],
  ['showPhone', 'Public Phone Number', 'Show phone number in Footer'],
  ['showLocation', 'Location', 'Show Makrana, Rajasthan in Portrait & Footer'],
  ['showSocials', 'Social Links', 'Show GitHub, LinkedIn, Instagram & social links'],
  ['showResume', 'Resume Links', 'Show Resume button & section links'],
  ['showAcademic', 'Academic Journey & CGPA', 'Show Academic Results section'],
  ['showCertificates', 'Certificates', 'Show Certificates & Awards section'],
  ['showGithub', 'GitHub Activity', 'Show Recent GitHub Repositories section'],
  ['showLeetcode', 'LeetCode Stats & Badges', 'Show LeetCode section'],
  ['showBlogs', 'Blog Posts', 'Show Latest Blogs section'],
  ['showChat', 'Private Chat Link', 'Show /chat link in Contact section'],
  ['showSupport', 'Support / Coffee Button', 'Show Sponsor a 2 AM Commit CTA in Footer'],
];

const SECTION_KEYS = [
  ['achievements', 'Achievement Strip (CGPA / Graduation / Award / Internship)'],
  ['projects', 'Projects Showcase Section'],
  ['github', 'Recent GitHub Repositories'],
  ['leetcode', 'LeetCode Stats & Badges'],
  ['experience', 'Experience & Recognition Timeline'],
  ['skills', 'Technical Skills Section'],
  ['about', 'About Me Section'],
  ['studies', 'Academic Results / Journey Section'],
  ['certificates', 'Certificates & Awards Section'],
  ['aboutProjects', 'Behind the Code Section'],
  ['blogs', 'Latest Blogs Section'],
  ['contact', 'Contact Form Section'],
];

const BUTTON_KEYS = [
  ['heroViewProjects', 'Hero: View Projects button'],
  ['heroResume', 'Hero: Resume button'],
  ['heroContact', 'Hero: Contact link'],
  ['footerSupport', 'Footer: Sponsor a 2 AM Commit button'],
  ['contactChat', 'Contact: Open Private Chat link'],
];

const GRANULAR_TABS = [
  ['studies', 'Marksheets'],
  ['certificates', 'Certificates'],
  ['projects', 'Projects'],
  ['blogs', 'Blogs'],
  ['sections', 'Sections'],
  ['buttons', 'Buttons'],
];

export function SiteContentManager({
  initialSiteContent,
  initialSkills = [],
  projects = [],
  studies = [],
  certificates = [],
  blogs = [],
  onNotify,
}) {
  const [hero, setHero] = useState(initialSiteContent?.hero || {});
  const [about, setAbout] = useState(initialSiteContent?.about || {});
  const [contact, setContact] = useState(initialSiteContent?.contact || {});
  const [privacy, setPrivacy] = useState({
    ...DEFAULT_PRIVACY,
    ...(initialSiteContent?.privacy || {}),
    hiddenSections: Array.isArray(initialSiteContent?.privacy?.hiddenSections) ? initialSiteContent.privacy.hiddenSections : [],
    hiddenStudies: Array.isArray(initialSiteContent?.privacy?.hiddenStudies) ? initialSiteContent.privacy.hiddenStudies : [],
    hiddenCertificates: Array.isArray(initialSiteContent?.privacy?.hiddenCertificates) ? initialSiteContent.privacy.hiddenCertificates : [],
    hiddenProjects: Array.isArray(initialSiteContent?.privacy?.hiddenProjects) ? initialSiteContent.privacy.hiddenProjects : [],
    hiddenBlogs: Array.isArray(initialSiteContent?.privacy?.hiddenBlogs) ? initialSiteContent.privacy.hiddenBlogs : [],
    hiddenButtons: Array.isArray(initialSiteContent?.privacy?.hiddenButtons) ? initialSiteContent.privacy.hiddenButtons : [],
  });
  const [granularTab, setGranularTab] = useState('studies');
  const [granularSearch, setGranularSearch] = useState('');

  function toggleHiddenItem(listKey, itemId) {
    setPrivacy((prev) => {
      const current = Array.isArray(prev[listKey]) ? prev[listKey] : [];
      const exists = current.includes(itemId);
      return {
        ...prev,
        [listKey]: exists ? current.filter((id) => id !== itemId) : [...current, itemId],
      };
    });
  }

  function getGranularItems() {
    if (granularTab === 'studies') {
      return {
        listKey: 'hiddenStudies',
        items: studies.map((s) => ({ id: s.id || s._id || s.title, label: s.title, meta: s.institution || s.grade || 'Academic' })),
      };
    }
    if (granularTab === 'certificates') {
      return {
        listKey: 'hiddenCertificates',
        items: certificates.map((c) => ({ id: c.id || c._id || c.title, label: c.title, meta: c.issuer || c.category || 'Certificate' })),
      };
    }
    if (granularTab === 'projects') {
      return {
        listKey: 'hiddenProjects',
        items: projects.map((p) => ({ id: p.id || p._id || p.title, label: p.title, meta: p.category || 'Project' })),
      };
    }
    if (granularTab === 'blogs') {
      return {
        listKey: 'hiddenBlogs',
        items: blogs.map((b) => ({ id: b.id || b.slug || b.title, label: b.title, meta: b.category || 'Blog' })),
      };
    }
    if (granularTab === 'sections') {
      return {
        listKey: 'hiddenSections',
        items: SECTION_KEYS.map(([id, label]) => ({ id, label, meta: 'Homepage section' })),
      };
    }
    return {
      listKey: 'hiddenButtons',
      items: BUTTON_KEYS.map(([id, label]) => ({ id, label, meta: 'UI button / link' })),
    };
  }

  const activeGranular = getGranularItems();
  const hiddenSet = new Set(Array.isArray(privacy[activeGranular.listKey]) ? privacy[activeGranular.listKey] : []);
  const q = granularSearch.trim().toLowerCase();
  const filteredGranularItems = q
    ? activeGranular.items.filter((item) => `${item.label} ${item.meta}`.toLowerCase().includes(q))
    : activeGranular.items;
  const [skills, setSkills] = useState(
    initialSiteContent?.skills?.items || initialSkills || []
  );
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillIcon, setNewSkillIcon] = useState('react');
  const [newCustomLabel, setNewCustomLabel] = useState('');
  const [newCustomUrl, setNewCustomUrl] = useState('');
  const [newCustomIcon, setNewCustomIcon] = useState('website');
  const [savingSection, setSavingSection] = useState('');

  async function saveSection(section, data) {
    setSavingSection(section);
    try {
      const res = await fetch('/api/admin/site-content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ section, data }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to save');
      onNotify?.(`${section.toUpperCase()} section updated!`);
    } catch (err) {
      onNotify?.(err.message, 'error');
    } finally {
      setSavingSection('');
    }
  }

  function addSkill() {
    if (!newSkillName.trim()) return;
    setSkills([...skills, { name: newSkillName.trim(), icon: newSkillIcon.trim().toLowerCase() || 'react' }]);
    setNewSkillName('');
  }

  function removeSkill(idx) {
    setSkills(skills.filter((_, i) => i !== idx));
  }

  function addCustomLink() {
    if (!newCustomLabel.trim() || !newCustomUrl.trim()) return;
    const existing = Array.isArray(contact.customLinks) ? contact.customLinks : [];
    setContact({
      ...contact,
      customLinks: [
        ...existing,
        {
          id: `custom-${Date.now()}`,
          label: newCustomLabel.trim(),
          url: newCustomUrl.trim(),
          icon: newCustomIcon,
        },
      ],
    });
    setNewCustomLabel('');
    setNewCustomUrl('');
    setNewCustomIcon('website');
  }

  function removeCustomLink(idx) {
    const existing = Array.isArray(contact.customLinks) ? contact.customLinks : [];
    setContact({
      ...contact,
      customLinks: existing.filter((_, i) => i !== idx),
    });
  }

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings2 className="h-5 w-5 text-primary" /> Hero Section
          </CardTitle>
          <CardDescription>Customize your name, rotating roles, tagline, expected graduation, profile photo, and CTA buttons.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Display Name</label>
              <Input
                value={hero.name || ''}
                onChange={(e) => setHero({ ...hero, name: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Rotating Texts (comma-separated)</label>
              <Input
                value={Array.isArray(hero.dynamicTexts) ? hero.dynamicTexts.join(', ') : ''}
                onChange={(e) =>
                  setHero({
                    ...hero,
                    dynamicTexts: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                  })
                }
              />
            </div>
          </div>
          <div className="max-w-xs space-y-1.5">
            <label className="text-sm font-medium">Expected Graduation Year</label>
            <Input
              inputMode="numeric"
              maxLength={4}
              value={hero.expectedGraduation || ''}
              onChange={(e) => setHero({ ...hero, expectedGraduation: e.target.value.replace(/\D/g, '').slice(0, 4) })}
              placeholder="2027"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Hero Tagline</label>
            <Textarea
              rows={2}
              value={hero.tagline || ''}
              onChange={(e) => setHero({ ...hero, tagline: e.target.value })}
            />
          </div>
          <FileUploadField
            label="Profile Avatar Photo"
            value={hero.avatar || ''}
            onChange={(avatar) => setHero({ ...hero, avatar })}
            accept="image/*"
            category="profile"
          />
          <Button onClick={() => saveSection('hero', hero)} disabled={savingSection === 'hero'}>
            {savingSection === 'hero' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save Hero
          </Button>
        </CardContent>
      </Card>

      {/* About Section */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>About Me Section</CardTitle>
          <CardDescription>Edit your bio paragraphs and closing message.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Section Heading</label>
            <Input
              value={about.heading || ''}
              onChange={(e) => setAbout({ ...about, heading: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Bio Paragraphs (separate paragraphs with a blank line)</label>
            <Textarea
              rows={8}
              value={Array.isArray(about.paragraphs) ? about.paragraphs.join('\n\n') : ''}
              onChange={(e) =>
                setAbout({
                  ...about,
                  paragraphs: e.target.value.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
                })
              }
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Closing Line</label>
            <Input
              value={about.closingLine || ''}
              onChange={(e) => setAbout({ ...about, closingLine: e.target.value })}
            />
          </div>
          <Button onClick={() => saveSection('about', about)} disabled={savingSection === 'about'}>
            {savingSection === 'about' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save About Me
          </Button>
        </CardContent>
      </Card>

      {/* Skills Manager */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Tech Stack / Skills</CardTitle>
          <CardDescription>Add or remove skills shown in your Tech Stack grid.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              placeholder="Skill name (e.g. Docker)"
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
            />
            <Input
              placeholder="Icon key (e.g. react, python, next.js)"
              value={newSkillIcon}
              onChange={(e) => setNewSkillIcon(e.target.value)}
            />
            <Button type="button" variant="secondary" onClick={addSkill} className="shrink-0">
              <Plus className="h-4 w-4 mr-1" /> Add Skill
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 max-h-60 overflow-y-auto p-2 border rounded-md">
            {skills.map((skill, idx) => (
              <div
                key={`${skill.name}-${idx}`}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-xs"
              >
                <span>{skill.name}</span>
                <button
                  type="button"
                  onClick={() => removeSkill(idx)}
                  className="text-muted-foreground hover:text-destructive"
                  title="Remove skill"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
          <Button onClick={() => saveSection('skills', { items: skills })} disabled={savingSection === 'skills'}>
            {savingSection === 'skills' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save Skills
          </Button>
        </CardContent>
      </Card>

      {/* Contact & Footer */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle>Contact & Footer Links</CardTitle>
          <CardDescription>
            Update phone, email, optional social media apps, and add custom website links. Leave any field blank to hide it.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Phone (Optional)</label>
              <Input value={contact.phone || ''} onChange={(e) => setContact({ ...contact, phone: e.target.value })} placeholder="+91 ..." />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Email (Optional)</label>
              <Input value={contact.email || ''} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@example.com" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">GitHub URL (Optional)</label>
              <Input value={contact.githubUrl || ''} onChange={(e) => setContact({ ...contact, githubUrl: e.target.value })} placeholder="https://github.com/..." />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">LinkedIn URL (Optional)</label>
              <Input value={contact.linkedinUrl || ''} onChange={(e) => setContact({ ...contact, linkedinUrl: e.target.value })} placeholder="https://linkedin.com/in/..." />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Instagram URL (Optional)</label>
              <Input value={contact.instagramUrl || ''} onChange={(e) => setContact({ ...contact, instagramUrl: e.target.value })} placeholder="https://instagram.com/..." />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">X / Twitter URL (Optional)</label>
              <Input value={contact.twitterUrl || ''} onChange={(e) => setContact({ ...contact, twitterUrl: e.target.value })} placeholder="https://x.com/..." />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">YouTube URL (Optional)</label>
              <Input value={contact.youtubeUrl || ''} onChange={(e) => setContact({ ...contact, youtubeUrl: e.target.value })} placeholder="https://youtube.com/@..." />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">LeetCode URL (Optional)</label>
              <Input value={contact.leetcodeUrl || ''} onChange={(e) => setContact({ ...contact, leetcodeUrl: e.target.value })} placeholder="https://leetcode.com/u/..." />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">WhatsApp URL (Optional)</label>
              <Input value={contact.whatsappUrl || ''} onChange={(e) => setContact({ ...contact, whatsappUrl: e.target.value })} placeholder="https://wa.me/91..." />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Telegram URL (Optional)</label>
              <Input value={contact.telegramUrl || ''} onChange={(e) => setContact({ ...contact, telegramUrl: e.target.value })} placeholder="https://t.me/..." />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Discord URL (Optional)</label>
              <Input value={contact.discordUrl || ''} onChange={(e) => setContact({ ...contact, discordUrl: e.target.value })} placeholder="https://discord.gg/..." />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Personal Website URL (Optional)</label>
              <Input value={contact.websiteUrl || ''} onChange={(e) => setContact({ ...contact, websiteUrl: e.target.value })} placeholder="https://mywebsite.com" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">UPI ID for Buy Me a Coffee (Optional)</label>
              <Input value={contact.upiId || ''} onChange={(e) => setContact({ ...contact, upiId: e.target.value })} placeholder="yourname@okaxis or mobile@ybl" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Footer Name</label>
              <Input value={contact.footerName || ''} onChange={(e) => setContact({ ...contact, footerName: e.target.value })} />
            </div>
          </div>

          {/* Custom Social / Website Links */}
          <div className="pt-4 border-t space-y-3">
            <div>
              <h4 className="text-sm font-semibold flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-primary" /> Custom Social Apps & Websites (Optional)
              </h4>
              <p className="text-xs text-muted-foreground">
                Add any other social media app or custom website link (e.g. Kaggle, Medium, Portfolio, Store, Threads).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <Input
                placeholder="Label (e.g. Kaggle, My Blog)"
                value={newCustomLabel}
                onChange={(e) => setNewCustomLabel(e.target.value)}
              />
              <select
                value={newCustomIcon}
                onChange={(e) => setNewCustomIcon(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="website">Website / Globe</option>
                <option value="link">Custom Link</option>
                <option value="code">Coding / Kaggle / GFG</option>
                <option value="youtube">YouTube / Video</option>
                <option value="twitter">X / Twitter</option>
                <option value="discord">Discord / Community</option>
                <option value="whatsapp">WhatsApp / Chat</option>
                <option value="telegram">Telegram</option>
              </select>
              <Input
                type="url"
                placeholder="https://..."
                value={newCustomUrl}
                onChange={(e) => setNewCustomUrl(e.target.value)}
              />
              <Button type="button" variant="secondary" onClick={addCustomLink}>
                <Plus className="h-4 w-4 mr-1" /> Add Link
              </Button>
            </div>

            {Array.isArray(contact.customLinks) && contact.customLinks.length > 0 && (
              <div className="space-y-2">
                {contact.customLinks.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    className="flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm bg-muted/30"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Link2 className="h-4 w-4 text-primary shrink-0" />
                      <span className="font-medium shrink-0">{item.label}</span>
                      <span className="text-xs text-muted-foreground truncate">{item.url}</span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive shrink-0"
                      onClick={() => removeCustomLink(idx)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button onClick={() => saveSection('contact', contact)} disabled={savingSection === 'contact'}>
            {savingSection === 'contact' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save Contact & Footer
          </Button>
        </CardContent>
      </Card>

      {/* Privacy & Visibility Controls */}
      <Card className="border-primary/25">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" /> Privacy & Visibility Controls
          </CardTitle>
          <CardDescription>
            Turn off any switch to hide that personal information server-side from the public portfolio immediately.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {PRIVACY_FIELDS.map(([key, label, desc]) => (
              <div
                key={key}
                className="flex items-center justify-between gap-4 rounded-xl border border-border bg-muted/25 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
                <Switch
                  checked={privacy[key] !== false}
                  onCheckedChange={(checked) => setPrivacy((prev) => ({ ...prev, [key]: checked }))}
                  aria-label={label}
                />
              </div>
            ))}
          </div>
          <Button onClick={() => saveSection('privacy', privacy)} disabled={savingSection === 'privacy'}>
            {savingSection === 'privacy' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save Privacy Settings
          </Button>
        </CardContent>
      </Card>

      {/* Granular Item, Section & Button Visibility Manager */}
      <Card className="border-primary/25">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <EyeOff className="h-5 w-5 text-primary" /> Hide Specific Items, Sections & Buttons
          </CardTitle>
          <CardDescription>
            Manually hide or show any individual marksheet (e.g. 10th Grade), certificate, project, blog, section, or button with one click. Click Save after changes.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {GRANULAR_TABS.map(([tabKey, label]) => {
              const listKey =
                tabKey === 'studies'
                  ? 'hiddenStudies'
                  : tabKey === 'certificates'
                    ? 'hiddenCertificates'
                    : tabKey === 'projects'
                      ? 'hiddenProjects'
                      : tabKey === 'blogs'
                        ? 'hiddenBlogs'
                        : tabKey === 'sections'
                          ? 'hiddenSections'
                          : 'hiddenButtons';
              const hiddenCount = (privacy[listKey] || []).length;
              return (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => {
                    setGranularTab(tabKey);
                    setGranularSearch('');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    granularTab === tabKey
                      ? 'border-transparent bg-gradient-to-r from-[#6d28d9] via-[#8400ff] to-[#c026d3] text-white'
                      : 'border-border bg-muted/30 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span>{label}</span>
                  {hiddenCount > 0 && (
                    <span className="rounded-full bg-black/25 px-1.5 py-0.5 text-[10px] font-semibold">
                      {hiddenCount} hidden
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={granularSearch}
              onChange={(e) => setGranularSearch(e.target.value)}
              placeholder={`Search ${granularTab}...`}
              className="pl-9"
            />
          </div>

          <div className="grid max-h-[420px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 md:grid-cols-2">
            {filteredGranularItems.map((item) => {
              const isHidden = hiddenSet.has(item.id);
              return (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
                    isHidden ? 'border-amber-500/35 bg-amber-500/5 opacity-80' : 'border-border bg-muted/20'
                  }`}
                >
                  <div className="min-w-0">
                    <p className={`truncate text-sm font-medium ${isHidden ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                      {item.label}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">{item.meta}</p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant={isHidden ? 'outline' : 'secondary'}
                    onClick={() => toggleHiddenItem(activeGranular.listKey, item.id)}
                    className="shrink-0 gap-1.5 text-xs"
                  >
                    {isHidden ? (
                      <>
                        <Eye className="h-3.5 w-3.5 text-primary" /> Show
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Hide
                      </>
                    )}
                  </Button>
                </div>
              );
            })}
            {filteredGranularItems.length === 0 && (
              <p className="col-span-full py-6 text-center text-xs text-muted-foreground">No matching items.</p>
            )}
          </div>

          <Button onClick={() => saveSection('privacy', privacy)} disabled={savingSection === 'privacy'}>
            {savingSection === 'privacy' ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            Save Visibility Changes
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
