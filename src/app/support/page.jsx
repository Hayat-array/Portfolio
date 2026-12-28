import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BuyCoffee } from '@/components/BuyCoffee';
import { getSiteContentData } from '@/lib/portfolio-data';

export const metadata = {
  title: 'Support | Hayat Ali',
  description: 'Optionally support Hayat Ali’s open-source projects and late-night commits.',
};

export default async function SupportPage() {
  const siteContent = await getSiteContentData();
  const upiId =
    siteContent?.contact?.upiId ||
    process.env.UPI_ID ||
    process.env.NEXT_PUBLIC_UPI_ID ||
    '';
  const enableRazorpay = Boolean(
    (process.env.RZP_KEY_ID || process.env.NEXT_PUBLIC_RZP_KEY_ID) && process.env.RZP_KEY_SECRET,
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 px-4 pb-12 pt-8 sm:pt-12">
        <div className="mx-auto mb-7 max-w-xl text-center">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Optional support</p>
          <h1 className="font-headline text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Sponsor a 2 AM Commit</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">If something I’ve built has been useful, you can support future experiments. There’s no expectation to contribute.</p>
        </div>
        <BuyCoffee upiId={upiId} enableRazorpay={enableRazorpay} />
      </main>
      <Footer contact={siteContent.contact} />
    </div>
  );
}
