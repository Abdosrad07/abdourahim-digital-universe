const GITHUB_USER = "Abdosrad07";

// Camtel-internal context and the self-described private lab stay off the site.
const EXCLUDED_REPOS = new Set(["Camtel_Project", "NetLabOps"]);

type RawRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  homepage: string | null;
};

export type PublicRepo = {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  homepage: string | null;
};

export async function getPublicRepos(): Promise<PublicRepo[] | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
      { headers, next: { revalidate: 3600 } },
    );

    if (!response.ok) {
      return null;
    }

    const repos = (await response.json()) as RawRepo[];

    return repos
      .filter((repo) => !EXCLUDED_REPOS.has(repo.name))
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
        homepage: repo.homepage?.startsWith("http") ? repo.homepage : null,
      }));
  } catch {
    return null;
  }
}
