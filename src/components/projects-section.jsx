'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import Link from 'next/link';
import { ExternalLink, Github, Globe } from 'lucide-react';
import { Section } from './section';
import { cn } from '@/lib/utils';
import { ProjectImageCarousel } from './ProjectImageCarousel';

export function ProjectsSection({ projects = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const base = ['All', 'Web App', 'AI / Python', 'Machine Learning', 'Full Stack', 'Frontend', 'Backend', 'Terminal App'];
    const dynamicCats = projects.map((p) => p.category).filter(Boolean);
    return Array.from(new Set([...base, ...dynamicCats])).filter(
      (cat) => cat === 'All' || projects.some((p) => p.category === cat)
    );
  }, [projects]);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const getProjectLinks = (project) => {
    const github =
      project.githubUrl ||
      (project.link && project.link.includes('github.com') ? project.link : '');
    const live =
      project.liveUrl ||
      project.website ||
      (project.link && !project.link.includes('github.com') ? project.link : '');
    return { github, live };
  };

  return (
    <Section id="projects" className="fade-in-up">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">Featured Projects</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Here are some of the projects I&apos;m proud to have worked on.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? 'default' : 'ghost'}
            onClick={() => setActiveCategory(category)}
            className={cn(
              activeCategory === category
                ? 'animated-gradient text-primary-foreground'
                : 'text-muted-foreground'
            )}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project, index) => {
            const { github, live } = getProjectLinks(project);
            return (
              <Card
                key={project.id || project.title}
                className="overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="p-0">
                  <ProjectImageCarousel
                    images={project.images}
                    image={project.image}
                    title={project.title}
                    aiHint={project.aiHint}
                  />
                </CardHeader>
                <CardContent className="p-6 flex flex-col flex-1">
                  <CardTitle className="mb-2">{project.title}</CardTitle>
                  <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags?.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  {(live || github) && (
                    <div className="mt-auto flex flex-wrap gap-2">
                      {live && (
                        <Button asChild variant="default" className="flex-1 min-w-[120px]">
                          <Link href={live} target="_blank" rel="noopener noreferrer">
                            <Globe className="mr-2 h-4 w-4" />
                            Live Demo
                            <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                          </Link>
                        </Button>
                      )}
                      {github && (
                        <Button asChild variant="outline" className="flex-1 min-w-[120px]">
                          <Link href={github} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-4 w-4" />
                            GitHub
                          </Link>
                        </Button>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })
        ) : (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            No projects found in this category.
          </div>
        )}
      </div>
    </Section>
  );
}
