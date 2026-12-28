'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Shield,
  FileText,
  FolderKanban,
  GraduationCap,
  Award,
  BookOpen,
  Settings2,
  FolderOpen,
  MessageSquare,
  ExternalLink,
  LogOut,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProjectsManager } from './ProjectsManager';
import { ResumesManager } from './ResumesManager';
import { StudiesManager } from './StudiesManager';
import { CertificatesManager } from './CertificatesManager';
import { BlogsManager } from './BlogsManager';
import { SiteContentManager } from './SiteContentManager';
import { FilesManager } from './FilesManager';

export function AdminDashboardClient({
  projects = [],
  resumes = [],
  studies = [],
  certificates = [],
  blogs = [],
  siteContent = {},
  defaultSkills = [],
  unreadMessages = 0,
}) {
  const [toast, setToast] = useState(null);

  function notify(message, type = 'success') {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  }

  return (
    <main className="min-h-screen bg-background pb-16">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
        <div className="container mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none">Portfolio Admin Studio</h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Manage resumes, projects, education, certificates, blogs, files & content
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/" target="_blank">
                <ExternalLink className="h-4 w-4 mr-1.5" /> View Site
              </Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/messages">
                <MessageSquare className="h-4 w-4 mr-1.5" />
                Inbox
                {unreadMessages > 0 && (
                  <Badge className="ml-1.5 px-1.5 py-0 text-[10px]">{unreadMessages}</Badge>
                )}
              </Link>
            </Button>
            <form action="/api/admin/logout" method="post">
              <Button type="submit" variant="ghost" size="sm">
                <LogOut className="h-4 w-4 mr-1.5" /> Logout
              </Button>
            </form>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-in fade-in slide-in-from-bottom-4">
          <div
            className={`flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg border text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-destructive text-destructive-foreground border-destructive'
                : 'bg-card text-foreground border-primary/40'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="h-4 w-4" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 pt-6 space-y-6 max-w-7xl">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <Card>
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-primary" /> Resumes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 text-2xl font-bold">{resumes.length}</CardContent>
          </Card>
          <Card>
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <FolderKanban className="h-3.5 w-3.5 text-primary" /> Projects
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 text-2xl font-bold">{projects.length}</CardContent>
          </Card>
          <Card>
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-primary" /> Education
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 text-2xl font-bold">{studies.length}</CardContent>
          </Card>
          <Card>
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-primary" /> Certificates
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 text-2xl font-bold">{certificates.length}</CardContent>
          </Card>
          <Card>
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-primary" /> Blogs
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 text-2xl font-bold">{blogs.length}</CardContent>
          </Card>
          <Card>
            <CardHeader className="p-3 pb-1">
              <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5 text-primary" /> Unread Inbox
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 text-2xl font-bold">{unreadMessages}</CardContent>
          </Card>
        </div>

        {/* Main Management Tabs */}
        <Tabs defaultValue="projects" className="space-y-6">
          <TabsList className="flex flex-wrap h-auto gap-1.5 bg-muted/60 p-1.5 rounded-xl">
            <TabsTrigger value="projects" className="gap-1.5">
              <FolderKanban className="h-4 w-4" /> Projects
            </TabsTrigger>
            <TabsTrigger value="resumes" className="gap-1.5">
              <FileText className="h-4 w-4" /> Resumes
            </TabsTrigger>
            <TabsTrigger value="studies" className="gap-1.5">
              <GraduationCap className="h-4 w-4" /> Education
            </TabsTrigger>
            <TabsTrigger value="certificates" className="gap-1.5">
              <Award className="h-4 w-4" /> Certificates
            </TabsTrigger>
            <TabsTrigger value="blogs" className="gap-1.5">
              <BookOpen className="h-4 w-4" /> Blogs
            </TabsTrigger>
            <TabsTrigger value="site" className="gap-1.5">
              <Settings2 className="h-4 w-4" /> Site Content
            </TabsTrigger>
            <TabsTrigger value="files" className="gap-1.5">
              <FolderOpen className="h-4 w-4" /> Files & Media
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects">
            <ProjectsManager initialProjects={projects} onNotify={notify} />
          </TabsContent>

          <TabsContent value="resumes">
            <ResumesManager initialResumes={resumes} onNotify={notify} />
          </TabsContent>

          <TabsContent value="studies">
            <StudiesManager initialStudies={studies} onNotify={notify} />
          </TabsContent>

          <TabsContent value="certificates">
            <CertificatesManager
              initialCertificates={certificates}
              studies={studies}
              onNotify={notify}
            />
          </TabsContent>

          <TabsContent value="blogs">
            <BlogsManager initialBlogs={blogs} onNotify={notify} />
          </TabsContent>

          <TabsContent value="site">
            <SiteContentManager
              initialSiteContent={siteContent}
              initialSkills={defaultSkills}
              projects={projects}
              studies={studies}
              certificates={certificates}
              blogs={blogs}
              onNotify={notify}
            />
          </TabsContent>

          <TabsContent value="files">
            <FilesManager onNotify={notify} />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
