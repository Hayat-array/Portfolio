'use client';

import Link from 'next/link';
import { FolderKanban, Home, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function NotFoundScene() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-12 text-center">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[28rem]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#8400ff]/12 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[#d400ff]/12 blur-3xl" />

      {/* Floating curled papers */}
      <svg
        aria-hidden="true"
        viewBox="0 0 80 80"
        className="nf-float-slow pointer-events-none absolute right-[12%] top-[18%] hidden h-16 w-16 opacity-90 sm:block"
      >
        <path
          d="M16 18 C32 10, 52 14, 64 26 L56 58 C42 48, 26 48, 12 56 Z"
          fill="url(#nf-green-paper)"
        />
        <ellipse cx="38" cy="68" rx="22" ry="5" fill="#000" opacity="0.22" />
        <defs>
          <linearGradient id="nf-green-paper" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#22c55e" />
            <stop offset="1" stopColor="#065f46" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 90 90"
        className="nf-float-alt pointer-events-none absolute bottom-[16%] right-[16%] hidden h-20 w-20 opacity-95 sm:block"
      >
        <path
          d="M16 24 C34 10, 58 14, 72 28 L60 66 C44 54, 24 54, 10 64 Z"
          fill="url(#nf-purple-paper)"
        />
        <ellipse cx="42" cy="76" rx="24" ry="5.5" fill="#000" opacity="0.26" />
        <defs>
          <linearGradient id="nf-purple-paper" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#d400ff" />
            <stop offset="1" stopColor="#5b21b6" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 70 70"
        className="nf-float-fast pointer-events-none absolute left-[10%] top-[24%] hidden h-12 w-12 opacity-75 md:block"
      >
        <path
          d="M12 16 C28 8, 46 12, 56 24 L48 52 C34 44, 20 44, 8 50 Z"
          fill="url(#nf-indigo-paper)"
        />
        <defs>
          <linearGradient id="nf-indigo-paper" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#818cf8" />
            <stop offset="1" stopColor="#4338ca" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
          Error 404
        </p>

        <h1 className="mt-2 font-headline text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl">
          Page Not Found
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="button-primary rounded-xl px-6 text-white">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" /> Return Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-xl px-5">
            <Link href="/#projects">
              <FolderKanban className="mr-2 h-4 w-4" /> View Projects
            </Link>
          </Button>
        </div>

        {/* Animated 404 Box with Peeking Mascot */}
        <div className="relative mt-6 w-full max-w-[300px] sm:max-w-[340px]">
          <svg viewBox="0 0 320 230" className="h-auto w-full overflow-visible" role="img" aria-label="Animated character peeking out of a 404 box">
            {/* Soft ground shadow */}
            <ellipse cx="160" cy="212" rx="108" ry="12" fill="#000" opacity="0.32" />

            {/* Back flap */}
            <polygon points="88,108 176,78 238,104 150,136" fill="#181c30" stroke="#312e59" strokeWidth="1.5" />

            {/* Box interior dark hole */}
            <polygon points="88,108 176,78 238,104 150,136" fill="#0b0d18" />

            {/* Peeking Character (animated up/down) */}
            <g className="nf-mascot">
              {/* Cute spiky head */}
              <path
                d="M126,126 C122,92 135,66 154,54 C156,66 164,68 168,58 C174,70 182,74 185,68 C194,84 198,104 196,126 Z"
                fill="#f8b4b4"
              />
              {/* Soft head shading */}
              <path
                d="M160,64 C178,76 194,96 194,126 L176,126 C178,98 170,78 160,64 Z"
                fill="#f4979c"
                opacity="0.5"
              />
              {/* Little ears */}
              <ellipse cx="122" cy="100" rx="8" ry="4.5" transform="rotate(-24 122 100)" fill="#f8b4b4" />
              <ellipse cx="198" cy="100" rx="8" ry="4.5" transform="rotate(24 198 100)" fill="#f8b4b4" />
              {/* Eyebrows */}
              <path d="M142,88 Q147,84 152,88" stroke="#2d1e2f" strokeWidth="2" strokeLinecap="round" fill="none" />
              <path d="M168,88 Q173,84 178,88" stroke="#2d1e2f" strokeWidth="2" strokeLinecap="round" fill="none" />
              {/* Blinking / looking eyes */}
              <g className="nf-eyes">
                <ellipse cx="147" cy="101" rx="5.5" ry="7.5" fill="#11131d" />
                <circle cx="145.5" cy="98.5" r="2" fill="#fff" />
                <ellipse cx="173" cy="101" rx="5.5" ry="7.5" fill="#11131d" />
                <circle cx="171.5" cy="98.5" r="2" fill="#fff" />
              </g>
              {/* Soft cheeks */}
              <ellipse cx="137" cy="110" rx="5" ry="2.5" fill="#ec4899" opacity="0.28" />
              <ellipse cx="183" cy="110" rx="5" ry="2.5" fill="#ec4899" opacity="0.28" />
            </g>

            {/* Box front-left face */}
            <polygon points="88,108 156,136 156,210 88,180" fill="#1d2238" stroke="#312e59" strokeWidth="1.5" />
            {/* Box front-right face */}
            <polygon points="156,136 238,104 238,178 156,210" fill="#14182a" stroke="#312e59" strokeWidth="1.5" />

            {/* Subtle scratch marks */}
            <path d="M196,158 L194,186 M204,154 L202,178 M211,162 L210,174" stroke="#64748b" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />

            {/* 404 stencil text on front-left face */}
            <text
              x="122"
              y="174"
              textAnchor="middle"
              fill="#a78bfa"
              opacity="0.72"
              fontFamily="monospace"
              fontSize="26"
              fontWeight="700"
              transform="skewY(22) translate(-5, -48)"
            >
              404
            </text>

            {/* Front-left open flap */}
            <polygon
              className="nf-flap-left"
              points="88,108 156,136 130,158 56,128"
              fill="#232842"
              stroke="#3b366a"
              strokeWidth="1.2"
            />
            {/* Front-right open flap */}
            <polygon
              className="nf-flap-right"
              points="156,136 238,104 268,124 186,158"
              fill="#1b1f34"
              stroke="#3b366a"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        <Link
          href="/#contact"
          className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-primary"
        >
          <Mail className="h-3.5 w-3.5" /> Report a broken link
        </Link>
      </div>

      <style jsx>{`
        .nf-mascot {
          animation: nf-peek 3.8s ease-in-out infinite;
          transform-origin: 160px 128px;
        }
        .nf-eyes {
          animation: nf-blink 4.6s ease-in-out infinite;
          transform-origin: 160px 101px;
        }
        .nf-float-slow {
          animation: nf-float 6.2s ease-in-out infinite;
        }
        .nf-float-alt {
          animation: nf-float-alt 5.4s ease-in-out infinite;
        }
        .nf-float-fast {
          animation: nf-float 4.6s ease-in-out infinite;
        }
        @keyframes nf-peek {
          0%, 100% { transform: translateY(10px); }
          45%, 65% { transform: translateY(-8px); }
        }
        @keyframes nf-blink {
          0%, 42%, 46%, 100% { transform: scaleY(1) translateX(0); }
          44% { transform: scaleY(0.1) translateX(0); }
          70%, 82% { transform: scaleY(1) translateX(3px); }
          20%, 30% { transform: scaleY(1) translateX(-3px); }
        }
        @keyframes nf-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-14px) rotate(7deg); }
        }
        @keyframes nf-float-alt {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(12px) rotate(-8deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .nf-mascot, .nf-eyes, .nf-float-slow, .nf-float-alt, .nf-float-fast {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
