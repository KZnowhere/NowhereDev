"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight, Box, ChartNoAxesCombined, Check, Files, Gauge, Github,
  Globe2, LayoutGrid, List, Wind, X, type LucideIcon,
} from "lucide-react";
import { portfolioProjects, type PortfolioProject, type ProjectArea } from "@/data/portfolioProjects";
import { useLanguage } from "@/components/providers/LanguageProvider";

type Filter = "All" | ProjectArea;
const filters: Filter[] = ["All", "Web", "Mobile", "AI", "Data"];
const marks: Record<string, LucideIcon> = {
  "isan-air-intelligence": Wind, nowtuneup: Gauge, nowerp: Box,
  nowinfo: Globe2, "nowhere-stock": ChartNoAxesCombined, fastfiles: Files,
};

function Cover({ project }: { project: PortfolioProject }) {
  const Mark = marks[project.id];
  return (
    <div className="project-cover" aria-hidden="true">
      <Image src={`/work/${project.id}.webp`} alt="" fill unoptimized />
      <span className="project-logo" lang="en">
        {Mark && <Mark size="1.15em" strokeWidth={2.1} />}
        {project.title}
      </span>
    </div>
  );
}

function CaseStudy({ project, dismiss }: { project: PortfolioProject; dismiss: () => void }) {
  const { language } = useLanguage();
  const th = language === "th";
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);

  const notes = [
    [th ? "โจทย์" : "The challenge", project.problem],
    [th ? "บทบาทของผม" : "My role", project.role],
    [th ? "วิธีแก้" : "How it works", project.solution],
  ] as const;

  return (
    <dialog ref={dialog} className="case" aria-labelledby="case-name"
      onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onClose={(e) => { if (!e.currentTarget.open) dismiss(); }}>
      <div>
        <div className="case-top">
          <span>{th ? "กรณีศึกษา" : "Case study"} <span className="text-muted-foreground">/ {project.category[language]}</span></span>
          <button type="button" onClick={() => dialog.current?.close()} aria-label={th ? "ปิด" : "Close case study"}>
            <X size={20} />
          </button>
        </div>
        <Cover project={project} />
        <div className="case-main">
          <h2 id="case-name" lang="en">{project.title}</h2>
          <p>{project.summary[language]}</p>
          {(project.liveUrl || project.githubRepo) && (
            <div className="hero-links">
              {project.liveUrl && <a className="action primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                {th ? "เปิดเว็บไซต์" : "Visit site"} <ArrowUpRight size={17} />
              </a>}
              {project.githubRepo && <a className="action" href={`https://github.com/${project.githubRepo}`} target="_blank" rel="noreferrer">
                <Github size={17} /> {th ? "ซอร์สโค้ด" : "Source code"}
              </a>}
            </div>
          )}
          {notes.map(([heading, text]) => (
            <div key={heading} className="case-note"><h3>{heading}</h3><p>{text[language]}</p></div>
          ))}
          <h3>{th ? "ฟีเจอร์หลัก" : "Highlights"}</h3>
          <ul className="highlights">
            {project.proof.map((fact) => <li key={fact.en}><Check size={17} />{fact[language]}</li>)}
          </ul>
          <h3>{th ? "เทคโนโลยีที่ใช้" : "Built with"}</h3>
          <ul className="tool-list">{project.tech.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          {project.latestShipped && (
            <a href={project.latestShipped.url} target="_blank" className="text-link mt-6" rel="noreferrer">
              {project.latestShipped.label[language]} <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const { language } = useLanguage();
  const th = language === "th";
  const [filter, setFilter] = useState<Filter>("All");
  const [list, setList] = useState(false);
  const [study, setStudy] = useState<PortfolioProject>();
  const visible = filter === "All" ? portfolioProjects
    : portfolioProjects.filter(({ areas }) => areas.includes(filter));

  return (
    <section id="projects" className="wrap work" aria-labelledby="work-title">
      <div className="work-head">
        <h2 className="section-title" id="work-title">
          {th ? "ผลงานที่คัดสรร" : "Selected work"}
          <sup aria-live="polite">({String(visible.length).padStart(2, "0")})</sup>
        </h2>
        <div className="filters" role="group" aria-label={th ? "กรองผลงาน" : "Filter projects by area"}>
          {filters.map((item) => (
            <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item === "All" && th ? "ทั้งหมด" : item}
            </button>
          ))}
        </div>
        <div className="view-switch" role="group" aria-label={th ? "รูปแบบการแสดงผล" : "Project view"}>
          <button type="button" aria-label={th ? "แบบตาราง" : "Grid view"} aria-pressed={!list} onClick={() => setList(false)}>
            <LayoutGrid size={17} />
          </button>
          <button type="button" aria-label={th ? "แบบรายการ" : "List view"} aria-pressed={list} onClick={() => setList(true)}>
            <List size={19} />
          </button>
        </div>
      </div>
      <div className={list ? "projects as-list" : "projects"} key={filter}>
        {visible.map((project) => (
          <article key={project.id} id={project.id} className="project" data-project={project.id}>
            <Cover project={project} />
            <div className="project-info">
              <h3>
                <button type="button" aria-haspopup="dialog" onClick={() => setStudy(project)}
                  aria-label={(th ? "อ่านกรณีศึกษา " : "View case study for ") + project.title}>
                  {project.title} <span className="open-project"><ArrowUpRight size={21} aria-hidden /></span>
                </button>
              </h3>
              <p>{project.category[language]}</p>
            </div>
            <p className="project-tags">{project.areas.join(" · ")}</p>
          </article>
        ))}
      </div>
      {study && <CaseStudy project={study} dismiss={() => setStudy(undefined)} />}
    </section>
  );
}
