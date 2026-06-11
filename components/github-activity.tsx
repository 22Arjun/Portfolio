"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Github, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "@/lib/content";

type Contribution = {
  date: string;
  count: number;
  level: number;
};

type GitHubResponse = {
  contributions: Contribution[];
  updatedAt: string;
};

const dayLabels = ["", "Mon", "", "Wed", "", "Fri", ""];
const cellSize = "12px";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function contributionLabel(day: Contribution) {
  const count = `${day.count} contribution${day.count === 1 ? "" : "s"}`;
  return `${count} on ${formatDate(day.date)}`;
}

function getLongestStreak(contributions: Contribution[]) {
  let current = 0;
  let longest = 0;

  for (const day of contributions) {
    current = day.count > 0 ? current + 1 : 0;
    longest = Math.max(longest, current);
  }

  return longest;
}

function getMonthLabels(weeks: Contribution[][]) {
  const labels: { label: string; column: number }[] = [];
  let previousMonth = "";

  weeks.forEach((week, index) => {
    const firstDay = week[0];
    if (!firstDay) return;

    const month = firstDay.date.slice(0, 7);
    if (month !== previousMonth) {
      labels.push({
        label: new Intl.DateTimeFormat("en-US", {
          month: "short",
          timeZone: "UTC",
        }).format(new Date(`${firstDay.date}T00:00:00Z`)),
        column: index + 1,
      });
      previousMonth = month;
    }
  });

  return labels;
}

export function GithubActivity() {
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [activeDay, setActiveDay] = useState<Contribution | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;

    fetch("/api/github-contributions")
      .then(async (response) => {
        if (!response.ok) throw new Error("Contribution data unavailable");
        return (await response.json()) as GitHubResponse;
      })
      .then((data) => {
        if (cancelled) return;
        setContributions(data.contributions);
        setActiveDay(data.contributions.at(-1) ?? null);
        setState("ready");
      })
      .catch(() => {
        if (!cancelled) setState("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const weeks = useMemo(() => {
    const result: Contribution[][] = [];
    for (let index = 0; index < contributions.length; index += 7) {
      result.push(contributions.slice(index, index + 7));
    }
    return result;
  }, [contributions]);

  const stats = useMemo(
    () => ({
      total: contributions.reduce((sum, day) => sum + day.count, 0),
      activeDays: contributions.filter((day) => day.count > 0).length,
      longestStreak: getLongestStreak(contributions),
    }),
    [contributions],
  );

  const monthLabels = useMemo(() => getMonthLabels(weeks), [weeks]);
  const gridColumns = `repeat(${Math.max(weeks.length, 1)}, ${cellSize})`;

  return (
    <div className="github-card">
      <div className="github-card-head">
        <div className="github-identity">
          <span className="github-icon">
            <Github size={20} />
          </span>
          <div>
            <strong>GitHub contributions</strong>
            <span>Real public activity · Past year</span>
          </div>
        </div>
        <a href={profile.github} target="_blank" rel="noreferrer">
          @{profile.githubUsername} <ArrowUpRight size={15} />
        </a>
      </div>

      {state === "loading" && (
        <div className="github-state">
          <RefreshCw size={17} className="github-loading-icon" />
          Loading contribution history...
        </div>
      )}

      {state === "error" && (
        <div className="github-state">
          Contribution activity is temporarily unavailable.
          <a href={profile.github} target="_blank" rel="noreferrer">
            View it on GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      )}

      {state === "ready" && (
        <>
          <div className="github-stats">
            <div>
              <strong>{stats.total.toLocaleString()}</strong>
              <span>contributions</span>
            </div>
            <div>
              <strong>{stats.activeDays}</strong>
              <span>active days</span>
            </div>
            <div>
              <strong>{stats.longestStreak}</strong>
              <span>day longest streak</span>
            </div>
            <motion.div
              className="github-day-inspector"
              key={activeDay?.date}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span data-level={activeDay?.level ?? 0} />
              <p>
                <strong>
                  {activeDay?.count ?? 0} contribution
                  {activeDay?.count === 1 ? "" : "s"}
                </strong>
                <span>{activeDay ? formatDate(activeDay.date) : "Select a day"}</span>
              </p>
            </motion.div>
          </div>

          <div className="github-calendar-scroll">
            <div className="github-calendar">
              <div
                className="github-months"
                style={{ gridTemplateColumns: gridColumns }}
                aria-hidden="true"
              >
                {monthLabels.map((month) => (
                  <span
                    key={`${month.label}-${month.column}`}
                    style={{ gridColumn: month.column }}
                  >
                    {month.label}
                  </span>
                ))}
              </div>
              <div className="github-calendar-body">
                <div className="github-days" aria-hidden="true">
                  {dayLabels.map((day, index) => (
                    <span key={`${day}-${index}`}>{day}</span>
                  ))}
                </div>
                <div
                  className="contribution-grid"
                  style={{ gridTemplateColumns: gridColumns }}
                  aria-label={`${stats.total} GitHub contributions in the past year`}
                >
                  {weeks.map((week, weekIndex) =>
                    week.map((day, dayIndex) => (
                      <button
                        className="contribution-cell"
                        data-level={day.level}
                        key={day.date}
                        style={{
                          gridColumn: weekIndex + 1,
                          gridRow: dayIndex + 1,
                        }}
                        title={contributionLabel(day)}
                        aria-label={contributionLabel(day)}
                        onMouseEnter={() => setActiveDay(day)}
                        onFocus={() => setActiveDay(day)}
                        onClick={() => setActiveDay(day)}
                      />
                    )),
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="github-card-foot">
            <p>
              Hover, focus, or tap any square to inspect the exact daily count.
            </p>
            <div className="github-legend" aria-label="Contribution intensity">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <i key={level} data-level={level} />
              ))}
              <span>More</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
