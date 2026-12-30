"use client";

import { ArrowDown, ArrowUpRight, Globe2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "@/components/providers/LanguageProvider";
import Sculpture from "./Sculpture";

function LocalTime() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Bangkok",
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="tabular-nums">{time} ICT</span>;
}

export default function Hero() {
  const { language } = useLanguage();
  const th = language === "th";
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="wrap hero-inner">
        <div className="intro">
          <div className="availability"><span aria-hidden />{th ? "เปิดรับงานใหม่" : "Available for work"}</div>
          <h1 id="hero-heading" lang="en">Product<br />Engineer<span>.</span></h1>
          <p>{siteConfig.hero.description[language]}</p>
          <div className="hero-links">
            <a className="action primary" href="#projects">
              {th ? "ดูผลงาน" : "View work"} <ArrowDown size={18} aria-hidden />
            </a>
            <a className="action" href={siteConfig.socials.github} target="_blank" rel="noreferrer">
              <FaGithub size={18} aria-hidden /> GitHub <ArrowUpRight size={15} aria-hidden />
            </a>
          </div>
        </div>
        <div className="location">
          <Globe2 size={15} aria-hidden />{th ? "ประเทศไทย" : "Thailand"}
          <span className="location-rule" /><LocalTime />
        </div>
        <Sculpture />
      </div>
    </section>
  );
}
