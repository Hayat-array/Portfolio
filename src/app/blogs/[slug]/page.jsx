import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getBlogBySlug, getSiteContentData } from '@/lib/portfolio-data';

export const dynamic = 'force-dynamic';

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const [blog, siteContent] = await Promise.all([
    getBlogBySlug(slug),
    getSiteContentData(),
  ]);

  if (!blog) {
    notFound();
  }

  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  const blocks = String(blog.content || '').split(/\n\s*\n/);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <article className="container mx-auto px-4 max-w-3xl space-y-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/blogs">
              <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to Blogs
            </Link>
          </Button>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <Badge>{blog.category || 'Article'}</Badge>
              {formattedDate && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> {formattedDate}
                </span>
              )}
              {blog.readTime && (
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" /> {blog.readTime}
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline leading-tight">
              {blog.title}
            </h1>
            {blog.excerpt && (
              <p className="text-lg text-muted-foreground">{blog.excerpt}</p>
            )}
          </div>

          {blog.coverImage && (
            <div className="rounded-xl overflow-hidden border bg-muted aspect-video">
              <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
            </div>
          )}

          <div className="prose dark:prose-invert max-w-none space-y-4 pt-2">
            {blocks.map((block, idx) => {
              const trimmed = block.trim();
              if (trimmed.startsWith('### ')) {
                return (
                  <h3 key={idx} className="text-xl font-bold pt-2 text-foreground">
                    {trimmed.replace(/^###\s+/, '')}
                  </h3>
                );
              }
              if (trimmed.startsWith('## ')) {
                return (
                  <h2 key={idx} className="text-2xl font-bold pt-3 text-foreground">
                    {trimmed.replace(/^##\s+/, '')}
                  </h2>
                );
              }
              if (trimmed.split('\n').every((line) => line.trim().startsWith('- '))) {
                return (
                  <ul key={idx} className="list-disc pl-6 space-y-1.5 text-muted-foreground">
                    {trimmed.split('\n').map((line, i) => (
                      <li key={i}>{line.trim().replace(/^-\s+/, '')}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="text-base leading-relaxed text-muted-foreground whitespace-pre-wrap">
                  {trimmed}
                </p>
              );
            })}
          </div>

          {blog.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-6 border-t">
              {blog.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </article>
      </main>
      <Footer contact={siteContent.contact} />
    </div>
  );
}
