'use client';

import Link from 'next/link';
import { BookOpen, ArrowRight, Clock, Tag } from 'lucide-react';
import { Section } from './section';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

export function BlogsSection({ blogs = [] }) {
  if (!blogs || blogs.length === 0) return null;

  const displayed = blogs.slice(0, 3);

  return (
    <Section id="blogs" className="fade-in-up py-16">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-semibold tracking-wide rounded-full border border-primary/20 bg-primary/10 text-primary">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Articles & Insights</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
          Latest Blogs
        </h2>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
          Thoughts, engineering deep dives, and lessons from building AI and full-stack applications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayed.map((blog) => (
          <Card
            key={blog.id || blog.slug}
            className="overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-primary/15 hover:-translate-y-1.5"
          >
            {blog.coverImage && (
              <div className="aspect-video w-full overflow-hidden bg-muted">
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            )}
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground mb-1.5">
                <Badge variant="secondary">{blog.category || 'Article'}</Badge>
                {blog.readTime && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {blog.readTime}
                  </span>
                )}
              </div>
              <CardTitle className="text-lg line-clamp-2">{blog.title}</CardTitle>
              <CardDescription className="line-clamp-3 mt-1.5">
                {blog.excerpt || blog.content}
              </CardDescription>
            </CardHeader>
            <CardContent className="mt-auto pt-3 flex flex-col gap-3">
              {blog.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {blog.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                    >
                      <Tag className="h-2.5 w-2.5" /> {tag}
                    </span>
                  ))}
                </div>
              )}
              <Button asChild variant="outline" className="w-full">
                <Link href={`/blogs/${blog.slug}`}>
                  Read Article <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center mt-8">
        <Button asChild variant="secondary" size="lg">
          <Link href="/blogs">
            View All Blogs <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
