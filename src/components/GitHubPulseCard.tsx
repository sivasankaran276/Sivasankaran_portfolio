import { useEffect, useState } from 'react';
import { ArrowUpRight, BookMarked, GitBranch } from 'lucide-react';
import { GITHUB_PULSE_FALLBACK, type GitHubFallbackRepo } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const CACHE_KEY = 'gh_pulse_sivasankaran276_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;
const USER_ENDPOINT = 'https://api.github.com/users/sivasankaran276';
const REPOS_ENDPOINT =
  'https://api.github.com/users/sivasankaran276/repos?sort=updated&per_page=3';

interface GitHubUserApi {
  public_repos?: number;
  followers?: number;
  html_url?: string;
}

interface GitHubRepoApi {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  updated_at?: string;
  stargazers_count?: number;
  fork?: boolean;
}

interface GitHubPulseState {
  publicRepos: number;
  followers: number;
  profileUrl: string;
  topLanguages: string[];
  repos: GitHubFallbackRepo[];
  source: 'live' | 'cached' | 'fallback';
}

interface CachedPayload {
  timestamp: number;
  data: Omit<GitHubPulseState, 'source'>;
}

function readCachedPulse(): GitHubPulseState | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (!parsed?.timestamp || !parsed?.data) return null;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      window.sessionStorage.removeItem(CACHE_KEY);
      return null;
    }
    return { ...parsed.data, source: 'cached' };
  } catch {
    return null;
  }
}

function writeCachedPulse(data: Omit<GitHubPulseState, 'source'>) {
  try {
    const payload: CachedPayload = {
      timestamp: Date.now(),
      data,
    };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

function formatRepoTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Recently';
  const diffMs = Date.now() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;

  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2A10 10 0 0 0 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21C9.5 20.77 9.5 20.14 9.5 19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.39 6 9.5 6.65 8.79C6.55 8.54 6.2 7.5 6.75 6.15C6.75 6.15 7.59 5.88 9.5 7.17C10.29 6.95 11.15 6.84 12 6.84C12.85 6.84 13.71 6.95 14.5 7.17C16.41 5.88 17.25 6.15 17.25 6.15C17.8 7.5 17.45 8.54 17.35 8.79C18 9.5 18.38 10.39 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26C14.5 19.6 14.5 20.68 14.5 21C14.5 21.27 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

const INITIAL_FALLBACK: GitHubPulseState = {
  publicRepos: GITHUB_PULSE_FALLBACK.publicRepos,
  followers: GITHUB_PULSE_FALLBACK.followers,
  profileUrl: GITHUB_PULSE_FALLBACK.profileUrl,
  topLanguages: GITHUB_PULSE_FALLBACK.topLanguages,
  repos: GITHUB_PULSE_FALLBACK.repos,
  source: 'fallback',
};

export function GitHubPulseCard({ className = '' }: { className?: string }) {
  const [pulse, setPulse] = useState<GitHubPulseState>(() => {
    if (typeof window === 'undefined') return INITIAL_FALLBACK;
    return readCachedPulse() ?? INITIAL_FALLBACK;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const cached = readCachedPulse();
    if (cached) {
      setPulse(cached);
      return;
    }

    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(USER_ENDPOINT, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(REPOS_ENDPOINT, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
        ]);

        if (!userRes.ok || !reposRes.ok) return;

        const userData = (await userRes.json()) as GitHubUserApi;
        const reposData = (await reposRes.json()) as GitHubRepoApi[];

        if (!Array.isArray(reposData)) return;

        const mappedRepos: GitHubFallbackRepo[] = reposData.slice(0, 3).map((repo) => ({
          name: repo.name,
          html_url: repo.html_url,
          description: repo.description || 'Public engineering repository.',
          language: repo.language,
          pushed_at: repo.pushed_at || repo.updated_at || new Date().toISOString(),
          stargazers_count: repo.stargazers_count ?? 0,
        }));

        const languageCounts = new Map<string, number>();
        for (const repo of mappedRepos) {
          if (repo.language) {
            languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
          }
        }
        const extractedLanguages = Array.from(languageCounts.entries())
          .sort((a, b) => b[1] - a[1])
          .map(([lang]) => lang)
          .slice(0, 4);

        const nextData: Omit<GitHubPulseState, 'source'> = {
          publicRepos:
            typeof userData.public_repos === 'number'
              ? userData.public_repos
              : GITHUB_PULSE_FALLBACK.publicRepos,
          followers:
            typeof userData.followers === 'number'
              ? userData.followers
              : GITHUB_PULSE_FALLBACK.followers,
          profileUrl: userData.html_url || GITHUB_PULSE_FALLBACK.profileUrl,
          topLanguages:
            extractedLanguages.length > 0
              ? extractedLanguages
              : GITHUB_PULSE_FALLBACK.topLanguages,
          repos: mappedRepos.length > 0 ? mappedRepos : GITHUB_PULSE_FALLBACK.repos,
        };

        writeCachedPulse(nextData);
        setPulse({ ...nextData, source: 'live' });
      } catch {
        // Network error, rate-limit, or abort: keep static fallback cleanly
      }
    }

    void fetchGitHub();

    return () => controller.abort();
  }, []);

  return (
    <SpotlightCard
      className={`flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors duration-300 hover:border-[#D1D5DB] ${className}`}
    >
      <div>
        {/* Top Row: Profile Handle & Repo Count */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] text-[#111111]">
              <GitHubMark className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <a
                  href={pulse.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs font-semibold text-[#111111] transition-colors hover:text-[#C26D3A]"
                >
                  @{GITHUB_PULSE_FALLBACK.username}
                </a>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[9.5px] font-medium tracking-wider text-[#6B7280] uppercase">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      pulse.source === 'fallback' ? 'bg-[#9CA3AF]' : 'bg-[#111111]'
                    }`}
                  />
                  {pulse.source === 'fallback' ? 'GitHub' : 'Live Sync'}
                </span>
              </div>
              <p className="font-mono text-[10px] tracking-wider text-[#9CA3AF] uppercase">
                Public Repositories &amp; Activity
              </p>
            </div>
          </div>

          <a
            href={pulse.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub profile"
            className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#111111] transition-all duration-200 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
          >
            <BookMarked className="h-3 w-3" />
            <span>{pulse.publicRepos} repos</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        {/* Top Languages Strip */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-y border-[#F0F1F3] py-3">
          <span className="mr-1 font-mono text-[10px] font-medium tracking-wider text-[#9CA3AF] uppercase">
            Stack:
          </span>
          {pulse.topLanguages.map((lang) => (
            <span
              key={lang}
              className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#374151]"
            >
              {lang}
            </span>
          ))}
        </div>

        {/* Latest Updated Repositories */}
        <ul className="mt-3.5 divide-y divide-[#F0F1F3]">
          {pulse.repos.map((repo) => (
            <li key={repo.name} className="py-2.5 first:pt-0.5 last:pb-0">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-lg transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <GitBranch className="h-3 w-3 shrink-0 text-[#9CA3AF] transition-colors group-hover:text-[#111111]" />
                    <span className="truncate font-mono text-xs font-semibold text-[#111111] underline-offset-2 group-hover:underline">
                      {repo.name}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#6B7280]">{repo.description}</p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-0.5">
                  <span className="font-mono text-[10px] text-[#6B7280] tabular-nums">
                    {formatRepoTimestamp(repo.pushed_at)}
                  </span>
                  {repo.language && (
                    <span className="font-mono text-[9.5px] text-[#9CA3AF]">{repo.language}</span>
                  )}
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Subtle Bottom Hairline Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-[#F0F1F3] pt-3 font-mono text-[10px] text-[#9CA3AF]">
        <span>github.com/{GITHUB_PULSE_FALLBACK.username}</span>
        <span>Updated via GitHub REST API</span>
      </div>
    </SpotlightCard>
  );
}
