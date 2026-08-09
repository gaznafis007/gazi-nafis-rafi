export type ContributionDay = {
  date: string;
  count: number;
};

export type GitHubStats = {
  username: string;
  totalContributions: number;
  contributions: ContributionDay[];
  repositories: number;
  followers: number;
};

const GITHUB_USERNAME = "gaznafis007";

export async function fetchGitHubStats(): Promise<GitHubStats | null> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) return null;

    const data = await res.json();
    const contributions: ContributionDay[] = data.contributions ?? [];

    const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/vnd.github.v3+json" },
    });

    let repositories = 0;
    let followers = 0;
    if (userRes.ok) {
      const user = await userRes.json();
      repositories = user.public_repos ?? 0;
      followers = user.followers ?? 0;
    }

    const totalContributions = contributions.reduce(
      (sum: number, d: ContributionDay) => sum + d.count,
      0
    );

    return {
      username: GITHUB_USERNAME,
      totalContributions,
      contributions,
      repositories,
      followers,
    };
  } catch {
    return null;
  }
}

export function buildContributionGrid(contributions: ContributionDay[]) {
  if (contributions.length === 0) return { weeks: [] as ContributionDay[][], months: [] as string[] };

  const sorted = [...contributions].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const firstDate = new Date(sorted[0].date);
  const startPad = (firstDate.getDay() + 6) % 7;

  const padded: (ContributionDay | null)[] = [
    ...Array(startPad).fill(null),
    ...sorted,
  ];

  while (padded.length % 7 !== 0) padded.push(null);

  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  const months: string[] = [];
  let lastMonth = "";
  for (const week of weeks) {
    const firstDay = week.find((d) => d !== null);
    if (firstDay) {
      const month = new Date(firstDay.date).toLocaleString("en-US", { month: "short" });
      if (month !== lastMonth) {
        months.push(month);
        lastMonth = month;
      } else {
        months.push("");
      }
    } else {
      months.push("");
    }
  }

  return { weeks, months };
}

export function getContributionColor(count: number): string {
  if (count === 0) return "oklch(0.2 0.02 160)";
  if (count < 3) return "oklch(0.42 0.12 150)";
  if (count < 6) return "oklch(0.56 0.17 150)";
  if (count < 10) return "oklch(0.72 0.21 148)";
  return "oklch(0.86 0.24 148)";
}
