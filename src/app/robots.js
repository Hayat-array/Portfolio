export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/chat'] },
    ],
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://codewithhsquare.vercel.app'}/sitemap.xml`,
  };
}
