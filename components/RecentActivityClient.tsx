"use client";

import { useState } from "react";
import { ArrowUpRight, GitCommitHorizontal, Tag } from "lucide-react";
import { portfolioProjects } from "@/data/portfolioProjects";
import type { GithubActivityItem } from "@/lib/githubActivity";
import { useLanguage } from "./providers/LanguageProvider";

const milestones = portfolioProjects.flatMap(({ title, latestShipped }) =>
  latestShipped ? [{ ...latestShipped, title }] : []
).sort((a, b) => b.date.localeCompare(a.date));

export default function RecentActivityClient({ activity }: { activity: GithubActivityItem[] }) {
  const { language } = useLanguage();
  const th = language === "th";
  const [commits, setCommits] = useState(activity.length > 0);
  const format = new Intl.DateTimeFormat(th ? "th-TH" : "en-GB", {
    year: "numeric", day: "2-digit", month: "short", timeZone: "Asia/Bangkok",
  });
  const rows = commits
    ? activity.map(item => ({
      title: item.projectTitle, date: item.committedAt, label: item.message, url: item.url,
    }))
    : milestones.map(item => ({ ...item, label: item.label[language] }));

  return (
    <section id="activity" aria-labelledby="activity-title" className="wrap band activity">
      <div className="activity-heading">
        <h2 id="activity-title" className="section-title">
          {th ? "ความเคลื่อนไหว" : "Dev log"}
        </h2>
        {activity.length > 0 && (
          <div className="filters" role="group" aria-label={th ? "เลือกประเภทกิจกรรม" : "Activity type"}>
            <button type="button" onClick={() => setCommits(true)} aria-pressed={commits}>
              {th ? "โค้ดล่าสุด" : "Commits"}
            </button>
            <button type="button" onClick={() => setCommits(false)} aria-pressed={!commits}>
              {th ? "อัปเดตสำคัญ" : "Milestones"}
            </button>
          </div>
        )}
      </div>
      <ul>
        {rows.map((row) => (
          <li key={row.url}>
            <a className="log-entry" href={row.url} target="_blank" rel="noreferrer">
              {commits ? <GitCommitHorizontal aria-hidden size={20} /> : <Tag aria-hidden size={16} />}
              <span>{row.title}</span>
              <span className="log-label">{row.label}</span>
              <time dateTime={row.date}>{format.format(new Date(row.date))}</time>
              <ArrowUpRight aria-hidden size={18} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
