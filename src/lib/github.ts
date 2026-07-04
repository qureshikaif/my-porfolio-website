const GITHUB_API = "https://api.github.com";
const USERNAME = "qureshikaif";

type RawRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  homepage: string | null;
  topics?: string[];
  fork: boolean;
  pushed_at: string;
};

export type GitHubRepo = {
  name: string;
  description: string;
  language: string;
  stars: number;
  url: string;
};

export type GitHubData = {
  followers: number;
  publicRepos: number;
  repos: GitHubRepo[];
  languages: { name: string; percentage: number }[];
};

const prettify = (name: string) =>
  name
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

/**
 * Public GitHub data, revalidated hourly (ISR). Repos tagged with the
 * "portfolio" topic on GitHub are featured first; otherwise the most
 * recently pushed repos that have a description are shown. Returns null
 * on any failure so callers can fall back to static content.
 */
export async function getGitHubData(): Promise<GitHubData | null> {
  try {
    const options = {
      next: { revalidate: 3600 },
      headers: { Accept: "application/vnd.github+json" },
    };

    const [userRes, reposRes] = await Promise.all([
      fetch(`${GITHUB_API}/users/${USERNAME}`, options),
      fetch(
        `${GITHUB_API}/users/${USERNAME}/repos?sort=pushed&per_page=100`,
        options
      ),
    ]);
    if (!userRes.ok || !reposRes.ok) return null;

    const user = await userRes.json();
    const allRepos: RawRepo[] = await reposRes.json();
    const own = allRepos.filter((repo) => !repo.fork);

    const tagged = own.filter((repo) => repo.topics?.includes("portfolio"));
    const featured = (
      tagged.length >= 3 ? tagged : own.filter((repo) => repo.description)
    )
      .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))
      .slice(0, 6);

    const langCounts: Record<string, number> = {};
    for (const repo of own) {
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] ?? 0) + 1;
      }
    }
    const total = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
    const languages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        percentage: Math.round((count / total) * 100),
      }));

    return {
      followers: user.followers,
      publicRepos: user.public_repos,
      repos: featured.map((repo) => ({
        name: prettify(repo.name),
        description: repo.description ?? "",
        language: repo.language ?? "Code",
        stars: repo.stargazers_count,
        url: repo.html_url,
      })),
      languages,
    };
  } catch {
    return null;
  }
}
