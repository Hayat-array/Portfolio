import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import { ScrollUtilities } from '@/components/ScrollUtilities';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://codewithhsquare.vercel.app';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Hayat Ali',
  url: siteUrl,
  jobTitle: 'AI/ML & Software Engineer',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'JECRC Foundation, Jaipur',
  },
  sameAs: [
    'https://github.com/Hayat-array',
    'https://www.linkedin.com/in/hayat-ali-887aab294',
    'https://leetcode.com/u/Hayat-Ali/',
  ],
};

export const metadata = {
  title: 'Hayat Ali | AI, Machine Learning & Software Engineering',
  description: 'Hayat Ali builds practical AI and full-stack applications, combining machine learning, data science and software engineering.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://codewithhsquare.vercel.app'),
  openGraph: {
    title: 'Hayat Ali | AI, Machine Learning & Software Engineering',
    description: 'Practical AI, data science and full-stack software projects by Hayat Ali.',
    type: 'website',
    siteName: 'Hayat Ali Portfolio',
  },
  twitter: {
    card: 'summary',
    title: 'Hayat Ali | AI & Software Engineering',
    description: 'Practical AI, data science and full-stack software projects by Hayat Ali.',
  },
  icons: {
    icon: '/favico.png',
  }
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        ></link>
      </head>
      <body className={cn('font-body antialiased')} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange
        >
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
          />
          <ScrollUtilities />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
