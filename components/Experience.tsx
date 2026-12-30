"use client";

import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "./providers/LanguageProvider";

export default function Experience() {
  const { language } = useLanguage();
  return (
    <section id="journey">
      <h3>{language === "th" ? "เส้นทางของผม" : "My journey"}</h3>
      <ol>
        {siteConfig.journey.map((item) => (
          <li key={item.period} className="stage">
            <span>{item.period}</span>
            <div>
              <h4>{item.title[language]}</h4>
              <p>{item.description[language]}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
