import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ResumeSelectorSection } from '@/components/resume-selector-section';
import { getResumesData, getSiteContentData } from '@/lib/portfolio-data';

export const dynamic = 'force-dynamic';

export default async function ResumesPage() {
  const [resumes, siteContent] = await Promise.all([
    getResumesData(),
    getSiteContentData(),
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 pt-16 md:pt-20">
        <ResumeSelectorSection resumes={resumes} />
      </main>
      <Footer contact={siteContent.contact} />
    </div>
  );
}
