'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import Image from 'next/image';
import { Section } from './section';
import {
  CERTIFICATE_CATEGORIES,
  certificates as defaultCertificates,
} from '@/lib/certificates-data';
import {
  Folder,
  FileText,
  ExternalLink,
  Search,
  Eye,
  Download,
  X,
  Sparkles,
  Maximize2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function ResumeToolSection({ certificates: certificatesProp }) {
  const certificates = certificatesProp?.length ? certificatesProp : defaultCertificates;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCertId, setActiveCertId] = useState(null);
  const [activeFormatMap, setActiveFormatMap] = useState({}); // { [id]: 'pdf' | 'image' }
  const [previewCert, setPreviewCert] = useState(null);

  const categoriesList = useMemo(() => {
    const dynamicCats = certificates.map((c) => c.category).filter(Boolean);
    return Array.from(new Set([...CERTIFICATE_CATEGORIES, ...dynamicCats]));
  }, [certificates]);

  const filteredCertificates = useMemo(() => {
    return certificates.filter((cert) => {
      const matchesCategory =
        selectedCategory === 'All' || cert.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        (cert.title || '').toLowerCase().includes(query) ||
        (cert.issuer || '').toLowerCase().includes(query) ||
        (cert.folder || '').toLowerCase().includes(query) ||
        (cert.educationRef || '').toLowerCase().includes(query) ||
        (cert.description || '').toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [certificates, selectedCategory, searchQuery]);

  const uniqueFolderCount = useMemo(() => {
    return new Set(certificates.map((c) => c.folder || 'general')).size;
  }, [certificates]);

  const getDownloadHref = (url) =>
    url?.startsWith('/api/files/') ? `${url}?download=1` : url;

  return (
    <Section id="certificates" className="py-16 fade-in-up">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-semibold tracking-wide rounded-full border border-primary/20 bg-primary/10 text-primary">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Verified Credentials & Awards</span>
        </div>
        <h2 className="mb-4 text-3xl font-bold md:text-4xl font-headline tracking-tight">
          Achievements & Certificates
        </h2>
        <p className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground">
          A curated collection of {certificates.length} credentials across {uniqueFolderCount} organized domains. Click any card to preview the certificate or PDF inline.
        </p>

        {/* Search & Category Filter */}
        <div className="mt-8 max-w-4xl mx-auto space-y-4 px-4">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by title, organization, or folder..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-full border border-border bg-card/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-foreground placeholder:text-muted-foreground"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground p-1"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categoriesList.map((cat) => {
              const count =
                cat === 'All'
                  ? certificates.length
                  : certificates.filter((c) => c.category === cat).length;
              const isActive = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25 scale-105'
                      : 'bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/40'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? 'bg-primary-foreground/20 text-primary-foreground'
                        : 'bg-background/80 text-muted-foreground'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid of Certificates */}
      {filteredCertificates.length === 0 ? (
        <div className="text-center py-16 px-4 bg-muted/20 rounded-2xl max-w-md mx-auto border border-dashed border-border">
          <p className="text-muted-foreground text-base">
            No certificates found matching &quot;{searchQuery}&quot;.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-6">
          {filteredCertificates.map((cert, index) => {
            const id = cert.id || cert._id || cert.title;
            const isActive = id === activeCertId;
            const hasPdf = Boolean(cert.pdf);
            const hasImage = Boolean(cert.image);
            const activeFormat =
              activeFormatMap[id] || (hasPdf && !hasImage ? 'pdf' : hasPdf ? 'pdf' : 'image');
            const activeFileUrl = activeFormat === 'pdf' && hasPdf ? cert.pdf : cert.image || cert.pdf;

            return (
              <Card
                key={id}
                onClick={() => setActiveCertId((prev) => (prev === id ? null : id))}
                className={cn(
                  'cursor-pointer flex flex-col overflow-hidden border-2 transition-all duration-300 rounded-xl',
                  isActive
                    ? 'border-primary shadow-lg shadow-primary/25 md:col-span-2 lg:col-span-1'
                    : 'border-border/50 hover:border-primary/40 hover:-translate-y-1'
                )}
                style={{ animationDelay: `${(index % 12) * 40}ms` }}
              >
                <CardHeader className="p-0 relative overflow-hidden">
                  {isActive ? (
                    <div
                      className="w-full bg-muted/40"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {hasPdf && hasImage && (
                        <div className="flex items-center justify-between px-3 py-2 bg-card border-b border-border/50">
                          <div className="flex gap-1.5">
                            <Button
                              type="button"
                              size="sm"
                              variant={activeFormat === 'pdf' ? 'default' : 'outline'}
                              className="h-7 px-2.5 text-xs"
                              onClick={() =>
                                setActiveFormatMap((m) => ({ ...m, [id]: 'pdf' }))
                              }
                            >
                              PDF Preview
                            </Button>
                            <Button
                              type="button"
                              size="sm"
                              variant={activeFormat === 'image' ? 'default' : 'outline'}
                              className="h-7 px-2.5 text-xs"
                              onClick={() =>
                                setActiveFormatMap((m) => ({ ...m, [id]: 'image' }))
                              }
                            >
                              Image Preview
                            </Button>
                          </div>
                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7"
                            onClick={() => setPreviewCert(cert)}
                            title="Fullscreen Preview"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      )}

                      {activeFormat === 'pdf' && hasPdf ? (
                        <iframe
                          title={cert.title}
                          src={cert.pdf}
                          className="w-full h-[380px] bg-white"
                        />
                      ) : hasImage ? (
                        <div
                          className="relative w-full h-[320px] bg-black/5 cursor-pointer"
                          onClick={() => setPreviewCert(cert)}
                        >
                          <Image
                            src={cert.image}
                            alt={cert.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-contain p-2"
                          />
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <div className="relative flex h-44 items-center justify-center bg-primary animated-gradient text-primary-foreground font-semibold text-base px-4 text-center">
                      <span>
                        {hasPdf && !hasImage
                          ? 'Click to view PDF'
                          : 'Click to view certificate'}
                      </span>

                      {cert.folder && (
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-background/90 text-foreground backdrop-blur-md shadow-sm">
                          <Folder className="w-3 h-3 text-primary" />
                          <span>{cert.folder}</span>
                        </div>
                      )}

                      {cert.badge && (
                        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[10px] font-medium bg-background/90 text-foreground backdrop-blur-md shadow-sm">
                          {cert.badge}
                        </div>
                      )}
                    </div>
                  )}
                </CardHeader>

                <CardContent className="flex flex-col flex-1 p-5 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-medium text-primary line-clamp-1">
                        {cert.issuer}
                      </span>
                      {hasPdf && (
                        <span className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          {hasImage ? 'PDF + Image' : 'PDF'}
                        </span>
                      )}
                    </div>

                    <CardTitle className="text-base font-semibold leading-snug text-foreground">
                      {cert.title}
                    </CardTitle>

                    {cert.educationRef && (
                      <p className="mt-1 text-[11px] font-medium text-primary/80">
                        Education: {cert.educationRef}
                      </p>
                    )}

                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-3">
                      {cert.description}
                    </p>
                  </div>

                  {isActive && activeFileUrl && (
                    <div
                      className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-border/40"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button asChild size="sm" className="flex-1">
                        <a href={activeFileUrl} target="_blank" rel="noopener noreferrer">
                          <Eye className="mr-1.5 h-3.5 w-3.5" />
                          Open
                        </a>
                      </Button>
                      <Button asChild size="sm" variant="outline" className="flex-1">
                        <a
                          href={getDownloadHref(activeFileUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                        >
                          <Download className="mr-1.5 h-3.5 w-3.5" />
                          Download
                        </a>
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => setPreviewCert(cert)}
                        title="Fullscreen"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal for Full Certificate / PDF Inspection */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-muted/40">
              <div className="flex items-center gap-2.5">
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  <Folder className="w-3.5 h-3.5" />
                  <span>{previewCert.folder || 'certificate'}</span>
                </span>
                <h3 className="text-sm md:text-base font-semibold text-foreground line-clamp-1">
                  {previewCert.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewCert(null)}
                className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 min-h-[350px] md:min-h-[540px] bg-black/40 overflow-auto flex items-center justify-center p-3">
              {previewCert.pdf && !previewCert.image ? (
                <iframe
                  title={previewCert.title}
                  src={previewCert.pdf}
                  className="w-full h-[70vh] rounded-lg bg-white"
                />
              ) : (
                <div className="relative w-full h-[65vh] max-h-[700px]">
                  <Image
                    src={previewCert.image || previewCert.pdf}
                    alt={previewCert.title}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-3.5 border-t border-border bg-card">
              <div>
                <p className="text-xs font-semibold text-primary">
                  {previewCert.issuer}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2 max-w-xl">
                  {previewCert.description}
                </p>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                {previewCert.pdf && (
                  <a
                    href={previewCert.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Open PDF</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {previewCert.image && (
                  <a
                    href={previewCert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg border border-border bg-muted/60 text-foreground hover:bg-muted transition-colors"
                  >
                    <span>Open Image</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
