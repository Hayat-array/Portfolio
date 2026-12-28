import { NextResponse } from 'next/server';

export const revalidate = 3600;

const LEETCODE_USERNAME = 'Hayat-Ali';

const LEETCODE_QUERY = `
  query userProfile($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        ranking
        userAvatar
      }
      submitStats {
        acSubmissionNum {
          difficulty
          count
        }
      }
      badges {
        id
        displayName
        icon
        creationDate
        category
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
  }
`;

export async function GET() {
  try {
    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username: LEETCODE_USERNAME },
      }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      throw new Error(`LeetCode returned ${response.status}`);
    }

    const payload = await response.json();
    const matchedUser = payload?.data?.matchedUser;
    if (!matchedUser) {
      throw new Error('User not found');
    }

    const totals = {};
    for (const item of payload?.data?.allQuestionsCount || []) {
      totals[item.difficulty] = Number(item.count) || 0;
    }

    const solved = {};
    for (const item of matchedUser?.submitStats?.acSubmissionNum || []) {
      solved[item.difficulty] = Number(item.count) || 0;
    }

    let calendar = {};
    try {
      calendar = JSON.parse(matchedUser?.userCalendar?.submissionCalendar || '{}');
    } catch {
      calendar = {};
    }

    const badges = (matchedUser?.badges || []).map((badge) => {
      const iconPath = String(badge.icon || '');
      const icon = iconPath.startsWith('http')
        ? iconPath
        : iconPath
          ? `https://leetcode.com${iconPath.startsWith('/') ? '' : '/'}${iconPath}`
          : '';
      return {
        id: badge.id,
        name: badge.displayName || 'Badge',
        icon,
        date: badge.creationDate || '',
        category: badge.category || 'OTHER',
      };
    });

    return NextResponse.json(
      {
        username: matchedUser.username || LEETCODE_USERNAME,
        ranking: Number(matchedUser?.profile?.ranking) || null,
        totalSolved: solved.All || 0,
        totalQuestions: totals.All || 0,
        easy: { solved: solved.Easy || 0, total: totals.Easy || 0 },
        medium: { solved: solved.Medium || 0, total: totals.Medium || 0 },
        hard: { solved: solved.Hard || 0, total: totals.Hard || 0 },
        streak: Number(matchedUser?.userCalendar?.streak) || 0,
        totalActiveDays: Number(matchedUser?.userCalendar?.totalActiveDays) || 0,
        calendar,
        badges,
        profileUrl: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
      },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
    );
  } catch {
    return NextResponse.json(
      { unavailable: true, profileUrl: `https://leetcode.com/u/${LEETCODE_USERNAME}/` },
      { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=900' } },
    );
  }
}
