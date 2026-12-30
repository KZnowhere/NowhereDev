"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "./providers/LanguageProvider";
import { playgroundUrl, siteConfig } from "@/data/siteConfig";
import Skills from "./Skills";
import Experience from "./Experience";

export default function About() {
  const { language } = useLanguage();
  const th = language === "th";
  return (
    <section className="wrap band" id="about" aria-labelledby="about-title">
      <div className="bio">
        <h2 id="about-title" className="section-title">{th ? "เกี่ยวกับผม" : "About me"}</h2>
        <div>
          <p className="bio-lead">{siteConfig.about.story[language]}</p>
          <p className="bio-detail">{siteConfig.about.approach[language]}</p>
          <a className="text-link" href={playgroundUrl} target="_blank" rel="noopener noreferrer">
            {th ? "ลองเล่นที่ NowIDK" : "Explore the NowIDK playground"} <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <div className="background-grid">
        <Skills />
        <Experience />
      </div>
    </section>
  );
}
