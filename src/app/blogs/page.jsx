import Link from 'next/link';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getBlogsData, getSiteContentData } from '@/lib/portfolio-data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Blogs | Hayat Ali',
  description: 'Articles, tutorials, and engineering notes by Hayat Ali.',
};

export default async function BlogsPage() {
  const [blogs, siteContent] = await Promise.all([
    getBlogsData({ includeUnpublished: false }),
    getSiteContentData(),
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-6xl space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold rounded-full border border-primary/20 bg-primary/10 text-primary">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Writing & Engineering Notes</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold font-headline">Blogs</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Deep dives into AI, Machine Learning, Next.js, and software architecture.
            </p>
          </div>

          {blogs.length === 0 ? (
            <Card className="text-center py-12">
              <CardHeader>
                <CardTitle>No blog posts published yet</CardTitle>
                <CardDescription>Check back soon for new articles!</CardDescription>
              </CardHeader>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <Card
                  key={blog.id || blog.slug}
                  className="overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-primary/15 hover:-translate-y-1"
                >
                  {blog.coverImage && (
                    <div className="aspect-video w-full overflow-hidden bg-muted">
                      <img src={blog.coverImage} alt={blog.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-1">
                      <Badge variant="secondary">{blog.category || 'Article'}</Badge>
                      {blog.readTime && (
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {blog.readTime}
                        </span>
                      )}
                    </div>
                    <CardTitle className="text-lg">{blog.title}</CardTitle>
                    <CardDescription className="line-clamp-3">
                      {blog.excerpt || blog.content}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto pt-2">
                    <Button asChild variant="outline" className="w-full">
                      <Link href={`/blogs/${blog.slug}`}>
                        Read Article <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer contact={siteContent.contact} />
    </div>
  );
}
