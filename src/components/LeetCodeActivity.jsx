'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Award, Code2, Flame } from 'lucide-react';
import { Section } from './section';

function buildHeatmapDays(calendar = {}) {
  const byDay = new Map();
  for (const [ts, count] of Object.entries(calendar || {})) {
    const d = new Date(Number(ts) * 1000);
    if (Number.isNaN(d.getTime())) continue;
    const key = d.toISOString().slice(0, 10);
    byDay.set(key, (byDay.get(key) || 0) + Number(count || 0));
  }

  const days = [];
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const totalDays = 52 * 7;

  for (let i = totalDays - 1; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    days.push({ date: key, count: byDay.get(key) || 0 });
  }
  return days;
}

function heatClass(count) {
  if (count <= 0) return 'bg-muted/75 dark:bg-white/[0.06]';
  if (count === 1) return 'bg-emerald-300/80 dark:bg-emerald-900';
  if (count <= 3) return 'bg-emerald-400 dark:bg-emerald-700';
  if (count <= 6) return 'bg-emerald-500 dark:bg-emerald-500';
  return 'bg-emerald-600 dark:bg-emerald-400';
}

function DifficultyBar({ label, solved, total, colorClass }) {
  const pct = total > 0 ? Math.min((solved / total) * 100, 100) : 0;
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between text-xs">
        <span className="font-semibold text-foreground">{label}</span>
        <span className="font-mono text-[11px] text-muted-foreground">
          <span className="font-semibold text-foreground">{solved}</span> / {total}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full transition-all duration-700 ${colorClass}`}
          style={{ width: `${Math.max(pct, solved > 0 ? 3 : 0)}%` }}
        />
      </div>
    </div>
  );
}

const SNAPSHOT_DATA = {
  username: 'Hayat-Ali',
  ranking: 358531,
  totalSolved: 388,
  totalQuestions: 4156,
  easy: { solved: 133, total: 983 },
  medium: { solved: 204, total: 2168 },
  hard: { solved: 51, total: 1005 },
  isSnapshot: true,
  badges: [
    { id: '200-days-2026', name: '200 Days Badge', date: '2026-10-17', category: 'ANNUAL', accent: 'from-violet-500 to-fuchsia-500', short: '200' },
    { id: '100-days-2026', name: '100 Days Badge', date: '2026-04-11', category: 'ANNUAL', accent: 'from-blue-500 to-indigo-500', short: '100' },
    { id: '50-days-2026', name: '50 Days Badge', date: '2026-02-20', category: 'ANNUAL', accent: 'from-emerald-500 to-green-500', short: '50' },
    { id: '50-days-2025', name: '50 Days Badge', date: '2025-12-15', category: 'ANNUAL', accent: 'from-lime-500 to-emerald-500', short: '50' },
    { id: 'apr-2026', name: 'Apr Badge', date: '2026-04-30', category: 'DAILY', accent: 'from-amber-400 to-yellow-500', short: 'APR' },
    { id: 'mar-2026', name: 'Mar Badge', date: '2026-03-31', category: 'DAILY', accent: 'from-emerald-400 to-teal-500', short: 'MAR' },
    { id: 'feb-2026', name: 'Feb Badge', date: '2026-02-28', category: 'DAILY', accent: 'from-cyan-400 to-teal-500', short: 'FEB' },
    { id: 'jan-2026', name: 'Jan Badge', date: '2026-01-31', category: 'DAILY', accent: 'from-sky-400 to-blue-500', short: 'JAN' },
  ],
  profileUrl: 'https://leetcode.com/u/Hayat-Ali/',
};

export function LeetCodeActivity({ profileUrl = 'https://leetcode.com/u/Hayat-Ali/' }) {
  const [data, setData] = useState(SNAPSHOT_DATA);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/leetcode/stats', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('LeetCode unavailable'))))
      .then((json) => {
        if (json && !json.unavailable && typeof json.totalSolved === 'number') {
          setData({ ...json, isSnapshot: false });
        }
      })
      .catch(() => {
        // Keep verified snapshot silently when live API is unavailable
      });
    return () => controller.abort();
  }, []);

  const heatmapDays = useMemo(() => buildHeatmapDays(data?.calendar), [data?.calendar]);
  const weeks = useMemo(() => {
    const cols = [];
    for (let i = 0; i < heatmapDays.length; i += 7) {
      cols.push(heatmapDays.slice(i, i + 7));
    }
    return cols;
  }, [heatmapDays]);
  const hasCalendar = Boolean(data?.calendar && Object.keys(data.calendar).length > 0);

  const progressPct = data?.totalQuestions
    ? Math.min((data.totalSolved / data.totalQuestions) * 100, 100)
    : 0;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progressPct / 100) * circumference;

  const annualBadges = (data?.badges || []).filter((b) => String(b.category).toUpperCase().includes('ANNUAL') || String(b.category).toUpperCase().includes('COMPETITION') || String(b.name).toLowerCase().includes('days'));
  const otherBadges = (data?.badges || []).filter((b) => !annualBadges.includes(b));

  return (
    <Section id="leetcode" className="scroll-mt-24 border-b border-border/70 bg-background py-12 sm:py-14">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">Problem solving</p>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-xl font-semibold tracking-[-0.03em]">LeetCode stats & badges</h2>
              {data?.isSnapshot && (
                <span className="rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  Snapshot · Dec 2026
                </span>
              )}
            </div>
          </div>
          <Link
            href={data?.profileUrl || profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            View LeetCode profile <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid min-w-0 gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Stats + Heatmap */}
            <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3.5 sm:gap-3 sm:pb-4">
                <div className="flex min-w-0 items-center gap-2">
                  <Code2 className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate text-sm font-semibold text-foreground">{data.username}</span>
                  {data.streak > 0 && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      <Flame className="h-3 w-3" /> {data.streak}d streak
                    </span>
                  )}
                </div>
                {data.ranking && (
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground sm:text-xs">
                    Rank <span className="font-semibold text-foreground">#{data.ranking.toLocaleString('en-US')}</span>
                  </span>
                )}
              </div>

              <div className="mt-5 grid min-w-0 items-center gap-5 sm:grid-cols-[120px_1fr] sm:gap-6">
                <div className="relative mx-auto flex h-24 w-24 shrink-0 items-center justify-center">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="7"
                      className="text-muted"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      fill="none"
                      stroke="url(#lc-ring-grad)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                    />
                    <defs>
                      <linearGradient id="lc-ring-grad" x1="0" y1="0" x2="96" y2="96" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#8400ff" />
                        <stop offset="1" stopColor="#d400ff" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute text-center">
                    <p className="text-xl font-bold leading-none text-foreground">{data.totalSolved}</p>
                    <p className="mt-1 text-[9px] font-medium uppercase tracking-wider text-muted-foreground">Solved</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <DifficultyBar label="Easy" solved={data.easy.solved} total={data.easy.total} colorClass="bg-emerald-500" />
                  <DifficultyBar label="Medium" solved={data.medium.solved} total={data.medium.total} colorClass="bg-amber-500" />
                  <DifficultyBar label="Hard" solved={data.hard.solved} total={data.hard.total} colorClass="bg-rose-500" />
                </div>
              </div>

              {hasCalendar ? (
                <div className="mt-6 min-w-0 border-t border-border/70 pt-4">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-1 text-[10px] text-muted-foreground">
                    <span className="font-semibold uppercase tracking-[0.12em]">Submission heatmap (52w)</span>
                    <span>{data.totalActiveDays} active days</span>
                  </div>
                  <div className="w-full overflow-x-auto pb-1">
                    <div className="inline-flex gap-[3px]">
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-[3px]">
                          {week.map((day) => (
                            <span
                              key={day.date}
                              title={`${day.date}: ${day.count} submission${day.count === 1 ? '' : 's'}`}
                              className={`h-[10px] w-[10px] rounded-[2px] ${heatClass(day.count)}`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4 text-[11px] text-muted-foreground">
                  <span>Live submission heatmap syncs automatically when LeetCode API is reachable.</span>
                  <Link href={data.profileUrl || profileUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                    Open profile →
                  </Link>
                </div>
              )}
            </div>

            {/* Badges */}
            <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-6">
              <div className="flex items-center gap-2 border-b border-border/70 pb-3.5 sm:pb-4">
                <Award className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm font-semibold text-foreground">Badges & Medals</span>
                <span className="ml-auto shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                  {(data.badges || []).length}
                </span>
              </div>

              {data.badges?.length ? (
                <div className="mt-4 space-y-4">
                  {annualBadges.length > 0 && (
                    <div>
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Annual & Streak Medals</p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
                        {annualBadges.slice(0, 6).map((badge) => (
                          <div key={badge.id} className="flex min-w-0 items-center gap-2.5 rounded-xl border border-border/70 bg-background/70 p-2.5">
                            {badge.icon ? (
                              <img src={badge.icon} alt={badge.name} loading="lazy" className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10" />
                            ) : (
                              <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-bold text-white shadow-sm sm:h-10 sm:w-10 ${badge.accent || 'from-violet-500 to-fuchsia-500'}`}>
                                {badge.short || 'LC'}
                              </span>
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[11px] font-semibold text-foreground sm:text-xs">{badge.name}</p>
                              {badge.date && <p className="mt-0.5 text-[10px] text-muted-foreground">{badge.date}</p>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {otherBadges.length > 0 && (
                    <div>
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Daily & Other Medals</p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
                        {otherBadges.slice(0, 6).map((badge) => (
                          <div key={badge.id} className="flex min-w-0 items-center gap-2.5 rounded-xl border border-border/70 bg-background/70 p-2.5">
                            {badge.icon ? (
                              <img src={badge.icon} alt={badge.name} loading="lazy" className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10" />
                            ) : (
                              <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-[10px] font-bold text-white shadow-sm sm:h-10 sm:w-10 ${badge.accent || 'from-amber-400 to-orange-500'}`}>
                                {badge.short || 'LC'}
                              </span>
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[11px] font-semibold text-foreground sm:text-xs">{badge.name}</p>
                              {badge.date && <p className="mt-0.5 text-[10px] text-muted-foreground">{badge.date}</p>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-6 text-xs text-muted-foreground">No public badges returned right now.</p>
              )}
            </div>
          </div>
      </div>
    </Section>
  );
}
