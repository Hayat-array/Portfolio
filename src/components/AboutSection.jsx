'use client';

import { DEFAULT_ABOUT } from '@/lib/default-data';

export function AboutSection({ about }) {
  const heading = about?.heading || DEFAULT_ABOUT.heading;
  const paragraphs = about?.paragraphs?.length ? about.paragraphs : DEFAULT_ABOUT.paragraphs;
  const closingLine = about?.closingLine || DEFAULT_ABOUT.closingLine;

  return (
    <section
      id="about"
      className="relative rounded-xl p-[2px] overflow-hidden group animate-fade-up"
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 bg-[length:200%_200%] animate-bg-pan" />

      <div className="relative m-2 rounded-md bg-card/85 backdrop-blur-md px-6 py-16 text-card-foreground border border-border/40 shadow-2xl transition-all duration-700 ease-in-out">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="mb-8 text-4xl font-bold md:text-5xl font-headline text-primary">
            {heading}
          </h1>

          <div className="space-y-6 text-justify">
            {paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={`text-lg leading-relaxed text-muted-foreground ${
                  idx === paragraphs.length - 1 ? 'pb-4 border-b border-border/40' : ''
                }`}
              >
                {para}
              </p>
            ))}
          </div>

          <p className="mt-8 text-xl font-bold pb-2 text-primary animate-pulse">
            {closingLine}
          </p>
        </div>
      </div>
    </section>
  );
}
