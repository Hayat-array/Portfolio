import { redirect } from 'next/navigation';
import { getAdminChatThreads } from '@/app/actions';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { AdminMessagesClient } from '@/components/admin/AdminMessagesClient';

export const dynamic = 'force-dynamic';

export default async function AdminMessagesPage() {
  const isAuthenticated = await isAdminAuthenticated();

  if (!isAuthenticated) {
    redirect('/admin/login');
  }

  const { threads, error } = await getAdminChatThreads({ includeError: true });

  return <AdminMessagesClient initialThreads={threads} dbError={error} />;
}
