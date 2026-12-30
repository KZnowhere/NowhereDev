"use client";

import { Braces, ChartNoAxesCombined, PanelsTopLeft, Plus } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "./providers/LanguageProvider";

const icons = [Braces, ChartNoAxesCombined, PanelsTopLeft];

export default function Skills() {
  const { language } = useLanguage();
  return (
    <section id="capabilities">
      <h3>{language === "th" ? "ความถนัด" : "Capabilities"}</h3>
      {siteConfig.capabilities.map((group, index) => {
        const Icon = icons[index];
        return (
          <details key={group.title.en} className="skill">
            <summary><Icon size={21} />{group.title[language]}<Plus size={19} /></summary>
            <p>{group.description[language]}</p>
            <ul className="tool-list">
              {group.tools.map(tool => <li key={tool}>{tool}</li>)}
            </ul>
          </details>
        );
      })}
    </section>
  );
}
