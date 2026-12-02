'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import Image from 'next/image';
import { Section } from './section';
import { academicRecords } from '@/lib/certificates-data';
import { GraduationCap, Eye, Download, ExternalLink, X, BookOpen, Maximize2, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StudiesSection({ studies }) {
  const records = studies?.length ? studies : academicRecords;
  const [activeStudyId, setActiveStudyId] = useState(null);
  const [activeFormatMap, setActiveFormatMap] = useState({});
  const [previewItem, setPreviewItem] = useState(null);

  const getDownloadHref = (url) =>
    url?.startsWith('/api/files/') ? `${url}?download=1` : url;

  return (
    <Section id="studies" className="fade-in-up py-16 bg-muted/20 border-t border-border/40">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-semibold tracking-wide rounded-full border border-primary/20 bg-primary/10 text-primary">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Academic Milestones</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
          Academic Education & Results
        </h2>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
          Academic journey spanning B.Tech in Computer Science & Engineering at JECRC Foundation, Rajasthan Technical University examinations, JEE Main, and Senior Secondary Board achievements. Click any card to view its marksheet or PDF inline.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-6">
        {records.map((study, index) => {
          const id = study.id || study._id || study.title || String(index);
          const isActive = id === activeStudyId;
          const hasPdf = Boolean(study.pdf);
          const hasImage = Boolean(study.image);
          const activeFormat =
            activeFormatMap[id] || (hasPdf && !hasImage ? 'pdf' : 'image');
          const activeFileUrl =
            activeFormat === 'pdf' && hasPdf ? study.pdf : study.image || study.pdf;

          return (
            <Card
              key={id}
              onClick={() => setActiveStudyId((prev) => (prev === id ? null : id))}
              className={cn(
                'cursor-pointer flex flex-col overflow-hidden border-2 transition-all duration-300 rounded-xl',
                isActive
                  ? 'border-primary shadow-lg shadow-primary/25'
                  : 'border-border/50 hover:border-primary/40 hover:-translate-y-1'
              )}
              style={{ animationDelay: `${index * 60}ms` }}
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
                            variant={activeFormat === 'image' ? 'default' : 'outline'}
                            className="h-7 px-2.5 text-xs"
                            onClick={() =>
                              setActiveFormatMap((m) => ({ ...m, [id]: 'image' }))
                            }
                          >
                            Marksheet Image
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant={activeFormat === 'pdf' ? 'default' : 'outline'}
                            className="h-7 px-2.5 text-xs"
                            onClick={() =>
                              setActiveFormatMap((m) => ({ ...m, [id]: 'pdf' }))
                            }
                          >
                            PDF Document
                          </Button>
                        </div>
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7"
                          onClick={() => setPreviewItem(study)}
                          title="Fullscreen Preview"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    )}

                    {activeFormat === 'pdf' && hasPdf ? (
                      <iframe
                        title={study.title}
                        src={study.pdf}
                        className="w-full h-[380px] bg-white"
                      />
                    ) : hasImage ? (
                      <div
                        className="relative w-full h-[320px] bg-black/5 cursor-pointer"
                        onClick={() => setPreviewItem(study)}
                      >
                        <Image
                          src={study.image}
                          alt={study.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-contain p-2"
                        />
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div className="relative flex h-44 items-center justify-center bg-primary animated-gradient text-primary-foreground font-semibold text-base px-4 text-center">
                    <span>Click to view marksheet</span>

                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-background/90 text-foreground backdrop-blur-md shadow-sm">
                      <BookOpen className="w-3 h-3 text-primary" />
                      <span>{study.institution}</span>
                    </div>

                    {study.grade && (
                      <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-background/90 text-foreground backdrop-blur-md shadow-sm">
                        {study.grade}
                      </div>
                    )}
                  </div>
                )}
              </CardHeader>

              <CardContent className="flex flex-col flex-1 p-5 justify-between">
                <div>
                  <CardTitle className="text-base font-semibold leading-snug text-foreground">
                    {study.title}
                  </CardTitle>
                  {study.period && (
                    <p className="mt-1 text-xs font-medium text-primary">{study.period}</p>
                  )}
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-3">
                    {study.description}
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
                      onClick={() => setPreviewItem(study)}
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

      {/* Lightbox Modal for Fullscreen Marksheet / PDF */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-muted/40">
              <div className="flex items-center gap-2.5">
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{previewItem.institution}</span>
                </span>
                <h3 className="text-sm md:text-base font-semibold text-foreground line-clamp-1">
                  {previewItem.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative flex-1 min-h-[300px] md:min-h-[500px] bg-black/40 overflow-auto flex items-center justify-center p-3">
              {previewItem.pdf && !previewItem.image ? (
                <iframe
                  title={previewItem.title}
                  src={previewItem.pdf}
                  className="w-full h-[70vh] rounded-lg bg-white"
                />
              ) : (
                <div className="relative w-full h-[65vh] max-h-[700px]">
                  <Image
                    src={previewItem.image || previewItem.pdf}
                    alt={previewItem.title}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              )}
            </div>

            <div className="flex items-center justify-between px-5 py-3.5 border-t border-border bg-card">
              <p className="text-xs text-muted-foreground line-clamp-2 max-w-xl">
                {previewItem.description}
              </p>
              <div className="flex items-center gap-2">
                {previewItem.pdf && (
                  <a
                    href={previewItem.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Open PDF</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {previewItem.image && (
                  <a
                    href={previewItem.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg border border-border bg-muted/60 text-foreground hover:bg-muted transition-colors"
                  >
                    <span>Open Original</span>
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
