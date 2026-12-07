import { useEffect, useState } from 'react';
import { PROFILE_DATA } from '../data/profile';

export interface GitHubLiveRepoMeta {
  name: string;
  pushedAt: string;
  stars: number;
  language: string | null;
  htmlUrl: string;
}

export interface GitHubSyncState {
  isLive: boolean;
  totalPublicRepos: number;
  ownPublicRepos: number;
  latestPushedRepo: string;
  latestPushDate: string;
  repoMap: Record<string, GitHubLiveRepoMeta>;
}

const CACHE_KEY = 'devfolio_gh_sync_v1';

const FALLBACK_STATE: GitHubSyncState = {
  isLive: false,
  totalPublicRepos: PROFILE_DATA.githubBaseline.totalPublicRepos,
  ownPublicRepos: PROFILE_DATA.githubBaseline.ownPublicRepos,
  latestPushedRepo: 'Anderson-Oloroso',
  latestPushDate: '2026-12-07',
  repoMap: {},
};

interface RawGitHubRepo {
  name: string;
  fork: boolean;
  pushed_at: string;
  stargazers_count: number;
  language: string | null;
  html_url: string;
}

export function useGitHubSync(): GitHubSyncState {
  const [state, setState] = useState<GitHubSyncState>(() => {
    if (typeof window === 'undefined') return FALLBACK_STATE;
    try {
      const cached = window.sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        return JSON.parse(cached) as GitHubSyncState;
      }
    } catch {
      // Ignore cache parse issues
    }
    return FALLBACK_STATE;
  });

  useEffect(() => {
    let cancelled = false;
    const username = import.meta.env.VITE_GITHUB_USERNAME || PROFILE_DATA.handle;

    async function syncFromGitHub() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
          {
            headers: {
              Accept: 'application/vnd.github+json',
            },
          },
        );
        if (!res.ok) return;
        const repos = (await res.json()) as RawGitHubRepo[];
        if (!Array.isArray(repos) || repos.length === 0 || cancelled) return;

        const ownRepos = repos.filter((r) => !r.fork);
        const repoMap: Record<string, GitHubLiveRepoMeta> = {};
        for (const repo of repos) {
          repoMap[repo.name] = {
            name: repo.name,
            pushedAt: repo.pushed_at ? repo.pushed_at.slice(0, 10) : '',
            stars: repo.stargazers_count ?? 0,
            language: repo.language,
            htmlUrl: repo.html_url,
          };
        }

        const latest = ownRepos[0] ?? repos[0];
        const nextState: GitHubSyncState = {
          isLive: true,
          totalPublicRepos: Math.max(repos.length, PROFILE_DATA.githubBaseline.totalPublicRepos),
          ownPublicRepos: Math.max(ownRepos.length, PROFILE_DATA.githubBaseline.ownPublicRepos),
          latestPushedRepo: latest?.name || FALLBACK_STATE.latestPushedRepo,
          latestPushDate: latest?.pushed_at
            ? latest.pushed_at.slice(0, 10)
            : FALLBACK_STATE.latestPushDate,
          repoMap,
        };

        setState(nextState);
        try {
          window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(nextState));
        } catch {
          // Ignore session storage quota errors
        }
      } catch {
        // Offline or rate-limited: verified snapshot remains active
      }
    }

    if (!state.isLive && typeof fetch === 'function') {
      void syncFromGitHub();
    }

    return () => {
      cancelled = true;
    };
  }, [state.isLive]);

  return state;
}
