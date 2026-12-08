/**
 * hooks/useGithub.js
 * Loads a GitHub profile and its most recently updated repositories from the
 * public API. Results are cached for 10 minutes per browser tab, which keeps
 * well under GitHub's limit of 60 anonymous requests an hour.
 */
import { useEffect, useState } from 'react';

const CACHE_MINUTES = 10;

export function useGithub(username, { count = 6 } = {}) {
  const [state, setState] = useState({ status: 'loading', user: null, repos: [] });

  useEffect(() => {
    const cacheKey = `github:${username}`;
    const controller = new AbortController();

    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
      if (cached && Date.now() - cached.at < CACHE_MINUTES * 60_000) {
        setState({ status: 'ready', user: cached.user, repos: cached.repos.slice(0, count), languages: cached.languages });
        return undefined;
      }
    } catch {
      // ignore a broken cache and fetch again
    }

    const load = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
          fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`, { signal: controller.signal }),
        ]);
        if (!userRes.ok || !reposRes.ok) throw new Error(`GitHub answered ${userRes.status}/${reposRes.status}`);

        const user = await userRes.json();
        const repos = (await reposRes.json())
          .filter((repo) => !repo.fork)
          .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));

        // Count repos per language to name the most used one.
        const languages = {};
        repos.forEach((repo) => {
          if (repo.language) languages[repo.language] = (languages[repo.language] || 0) + 1;
        });

        const slim = repos.map((r) => ({
          id: r.id,
          name: r.name,
          description: r.description,
          language: r.language,
          url: r.html_url,
          homepage: r.homepage,
          pushedAt: r.pushed_at,
        }));
        const slimUser = { publicRepos: user.public_repos, name: user.name };

        sessionStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), user: slimUser, repos: slim, languages }));
        setState({ status: 'ready', user: slimUser, repos: slim.slice(0, count), languages });
      } catch (error) {
        if (error.name !== 'AbortError') setState({ status: 'error', user: null, repos: [] });
      }
    };

    load();
    return () => controller.abort();
  }, [username, count]);

  return state;
}
