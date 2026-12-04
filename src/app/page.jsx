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
import { BuyCoffee } from '@/components/BuyCoffee';
import {
  getBlogsData,
  getCertificatesData,
  getProjectsData,
  getSiteContentData,
  getStudiesData,
} from '@/lib/portfolio-data';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [projects, studies, certificates, blogs, siteContent] = await Promise.all([
    getProjectsData(),
    getStudiesData(),
    getCertificatesData(),
    getBlogsData({ includeUnpublished: false }),
    getSiteContentData(),
  ]);

  const upiId =
    siteContent?.contact?.upiId ||
    process.env.UPI_ID ||
    process.env.NEXT_PUBLIC_UPI_ID ||
    '';

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection hero={siteContent.hero} />
        <SkillsSection skills={siteContent.skills} />
        <ProjectsSection projects={projects} />
        <AboutProjects />
        <ResumeToolSection certificates={certificates} />
        <StudiesSection studies={studies} />
        <BlogsSection blogs={blogs} />
        <AboutSection about={siteContent.about} />
        <BuyCoffee upiId={upiId} />
        <ContactSection />
      </main>
      <Footer contact={siteContent.contact} />
    </div>
  );
}
