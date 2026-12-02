import { redirect } from 'next/navigation';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export default async function AdminRootPage() {
  const authed = await isAdminAuthenticated();
  if (authed) {
    redirect('/admin/dashboard');
  }
  redirect('/admin/login');
}
