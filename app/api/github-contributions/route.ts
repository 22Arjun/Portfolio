import { NextResponse } from "next/server";
import { profile } from "@/lib/content";

type Contribution = {
  date: string;
  count: number;
  level: number;
};

const levelMap: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchFromGitHub(): Promise<Contribution[] | null> {
  if (!process.env.GITHUB_TOKEN) return null;

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `
        query ContributionCalendar($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                weeks {
                  contributionDays {
                    contributionCount
                    contributionLevel
                    date
                  }
                }
              }
            }
          }
        }
      `,
      variables: { login: profile.githubUsername },
    }),
    next: { revalidate: 3600 },
  });

  if (!response.ok) return null;

  const payload = await response.json();
  const weeks =
    payload?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (!Array.isArray(weeks)) return null;

  return weeks.flatMap(
    (week: {
      contributionDays: {
        contributionCount: number;
        contributionLevel: string;
        date: string;
      }[];
    }) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: levelMap[day.contributionLevel] ?? 0,
      })),
  );
}

async function fetchFromPublicFeed(): Promise<Contribution[]> {
  const response = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${profile.githubUsername}?y=last`,
    { next: { revalidate: 3600 } },
  );

  if (!response.ok) throw new Error("Public contribution feed unavailable");

  const payload = await response.json();
  if (!Array.isArray(payload?.contributions)) {
    throw new Error("Invalid contribution feed");
  }

  return payload.contributions;
}

export async function GET() {
  try {
    const githubContributions = await fetchFromGitHub();
    const contributions = githubContributions ?? (await fetchFromPublicFeed());

    return NextResponse.json(
      {
        contributions,
        source: githubContributions ? "github" : "public-feed",
        updatedAt: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "GitHub contribution data is temporarily unavailable." },
      { status: 503 },
    );
  }
}
