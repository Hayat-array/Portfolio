import { redirect } from 'next/navigation';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import {
  getBlogsData,
  getCertificatesData,
  getProjectsData,
  getResumesData,
  getSiteContentData,
  getStudiesData,
} from '@/lib/portfolio-data';
import { getAdminChatThreads } from '@/app/actions';
import { skillsList } from '@/components/skills-section';
import { AdminDashboardClient } from '@/components/admin/AdminDashboardClient';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect('/admin/login');
  }

  const [projects, resumes, studies, certificates, blogs, siteContent, threads] =
    await Promise.all([
      getProjectsData(),
      getResumesData(),
      getStudiesData(),
      getCertificatesData(),
      getBlogsData({ includeUnpublished: true }),
      getSiteContentData(),
      getAdminChatThreads().catch(() => []),
    ]);

  const unreadMessages = (threads || []).reduce(
    (acc, t) => acc + (t.unreadForAdmin || 0),
    0
  );

  return (
    <AdminDashboardClient
      projects={projects}
      resumes={resumes}
      studies={studies}
      certificates={certificates}
      blogs={blogs}
      siteContent={siteContent}
      defaultSkills={skillsList}
      unreadMessages={unreadMessages}
    />
  );
}
