import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { SkillsSection } from '@/components/skills-section';
import { ProjectsSection } from '@/components/projects-section';
import { ResumeToolSection } from '@/components/resume-tool-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { StudiesSection } from '@/components/StudiesSection';
import { AboutSection } from '@/components/AboutSection';
import { AboutProjects } from '@/components/AboutProjects';
import { BlogsSection } from '@/components/BlogsSection';
import { AchievementStrip, ExperienceSection, getPortfolioHighlights } from '@/components/ExperienceSection';
import { GithubActivity } from '@/components/GithubActivity';
import { LeetCodeActivity } from '@/components/LeetCodeActivity';
import {
  getBlogsData,
  getCertificatesData,
  getPublicProjectsData,
  getSiteContentData,
  getStudiesData,
} from '@/lib/portfolio-data';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [projects, studies, certificates, blogs, siteContent] = await Promise.all([
    getPublicProjectsData(),
    getStudiesData(),
    getCertificatesData(),
    getBlogsData({ includeUnpublished: false }),
    getSiteContentData(),
  ]);

  const privacy = siteContent.privacy || {};
  const hiddenSections = new Set(Array.isArray(privacy.hiddenSections) ? privacy.hiddenSections : []);
  const hiddenStudies = new Set(Array.isArray(privacy.hiddenStudies) ? privacy.hiddenStudies : []);
  const hiddenCertificates = new Set(Array.isArray(privacy.hiddenCertificates) ? privacy.hiddenCertificates : []);
  const hiddenProjects = new Set(Array.isArray(privacy.hiddenProjects) ? privacy.hiddenProjects : []);
  const hiddenBlogs = new Set(Array.isArray(privacy.hiddenBlogs) ? privacy.hiddenBlogs : []);
  const hiddenButtons = new Set(Array.isArray(privacy.hiddenButtons) ? privacy.hiddenButtons : []);

  const visibleProjects = projects.filter((p) => !hiddenProjects.has(p.id || p._id || p.title));
  const visibleStudies = studies.filter((s) => !hiddenStudies.has(s.id || s._id || s.title));
  const visibleCertificates = certificates.filter((c) => !hiddenCertificates.has(c.id || c._id || c.title));
  const visibleBlogs = blogs.filter((b) => !hiddenBlogs.has(b.id || b.slug || b.title));

  const publicContact = {
    ...siteContent.contact,
    email: privacy.showEmail === false ? '' : siteContent.contact?.email,
    phone: privacy.showPhone === false ? '' : siteContent.contact?.phone,
    hideLocation: privacy.showLocation === false,
    hideSupport: privacy.showSupport === false || hiddenButtons.has('footerSupport'),
    hideChat: privacy.showChat === false || hiddenButtons.has('contactChat'),
    hideViewProjects: hiddenButtons.has('heroViewProjects'),
    hideResume: privacy.showResume === false || hiddenButtons.has('heroResume'),
    hideContactBtn: hiddenButtons.has('heroContact'),
    ...(privacy.showSocials === false
      ? {
          githubUrl: '',
          linkedinUrl: '',
          instagramUrl: '',
          twitterUrl: '',
          youtubeUrl: '',
          leetcodeUrl: '',
          whatsappUrl: '',
          telegramUrl: '',
          discordUrl: '',
          websiteUrl: '',
          customLinks: [],
        }
      : {}),
  };

  const highlights = getPortfolioHighlights(visibleStudies, visibleCertificates);
  const paletteProjects = visibleProjects.map(({ id, title, tags }) => ({ id, title, tags }));
  const paletteBlogs =
    privacy.showBlogs === false || hiddenSections.has('blogs')
      ? []
      : visibleBlogs.map(({ slug, title, category }) => ({ slug, title, category }));
  const paletteSkills = (siteContent.skills?.items || []).map(({ name }) => ({ name }));

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header projects={paletteProjects} blogs={paletteBlogs} skills={paletteSkills} />
      <main className="flex-1">
        <HeroSection hero={siteContent.hero} contact={publicContact} highlights={highlights} />
        {!hiddenSections.has('achievements') && (
          <AchievementStrip highlights={highlights} expectedGraduation={siteContent.hero?.expectedGraduation || '2027'} />
        )}
        {!hiddenSections.has('projects') && <ProjectsSection projects={visibleProjects} />}
        {privacy.showGithub !== false && !hiddenSections.has('github') && <GithubActivity />}
        {privacy.showLeetcode !== false && !hiddenSections.has('leetcode') && (
          <LeetCodeActivity profileUrl={siteContent.contact?.leetcodeUrl || 'https://leetcode.com/u/Hayat-Ali/'} />
        )}
        {!hiddenSections.has('experience') && (
          <ExperienceSection certificates={visibleCertificates} highlights={highlights} />
        )}
        {!hiddenSections.has('skills') && (
          <SkillsSection skills={siteContent.skills} projects={paletteProjects} contact={publicContact} />
        )}
        {!hiddenSections.has('about') && <AboutSection about={siteContent.about} />}
        {privacy.showAcademic !== false && !hiddenSections.has('studies') && (
          <StudiesSection studies={visibleStudies} />
        )}
        {privacy.showCertificates !== false && !hiddenSections.has('certificates') && (
          <ResumeToolSection certificates={visibleCertificates} />
        )}
        {!hiddenSections.has('aboutProjects') && <AboutProjects projects={visibleProjects} />}
        {privacy.showBlogs !== false && !hiddenSections.has('blogs') && <BlogsSection blogs={visibleBlogs} />}
        {!hiddenSections.has('contact') && <ContactSection contact={publicContact} />}
      </main>
      <Footer contact={publicContact} />
    </div>
  );
}
