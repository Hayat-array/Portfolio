import { NextResponse } from 'next/server';

export const revalidate = 3600;

export async function GET() {
  try {
    const response = await fetch('https://api.github.com/users/Hayat-array/repos?sort=updated&direction=desc&per_page=8', {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3500),
    });

    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const repositories = await response.json();
    const publicRepositories = (Array.isArray(repositories) ? repositories : [])
      .filter((repository) => repository && repository.private === false)
      .slice(0, 6)
      .map((repository) => ({
        name: repository.name,
        description: repository.description || '',
        language: repository.language || 'Repository',
        stars: Number(repository.stargazers_count) || 0,
        updatedAt: repository.updated_at,
        url: repository.html_url,
      }));

    return NextResponse.json(
      { repositories: publicRepositories },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
    );
  } catch {
    return NextResponse.json(
      { repositories: [], unavailable: true },
      { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=900' } },
    );
  }
}
