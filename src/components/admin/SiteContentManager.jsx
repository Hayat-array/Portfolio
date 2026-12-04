'use client';

import { useState } from 'react';
import { Settings2, Save, Loader2, Plus, Trash2, Globe, Link2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { FileUploadField } from './FileUploadField';

export function SiteContentManager({ initialSiteContent, initialSkills = [], onNotify }) {
  const [hero, setHero] = useState(initialSiteContent?.hero || {});
  const [about, setAbout] = useState(initialSiteContent?.about || {});
  const [contact, setContact] = useState(initialSiteContent?.contact || {});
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
          <CardDescription>Customize your name, rotating roles, tagline, profile photo, and CTA buttons.</CardDescription>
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
    </div>
  );
}
