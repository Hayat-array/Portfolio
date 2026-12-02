import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ResumeToolSection } from '@/components/resume-tool-section';
import { StudiesSection } from '@/components/StudiesSection';
import { getCertificatesData, getSiteContentData, getStudiesData } from '@/lib/portfolio-data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Certifications & Studies | Hayat Ali',
  description: 'Verified academic achievements, degrees, and certification domains earned by Hayat Ali.',
};

export default async function StudiesPage() {
  const [certificates, studies, siteContent] = await Promise.all([
    getCertificatesData(),
    getStudiesData(),
    getSiteContentData(),
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 pt-20">
        <ResumeToolSection certificates={certificates} />
        <StudiesSection studies={studies} />
      </main>
      <Footer contact={siteContent.contact} />
    </div>
  );
}
