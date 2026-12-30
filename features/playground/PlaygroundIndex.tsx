"use client";

import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import ExperimentCard from "./components/ExperimentCard";
import { categories, filterExperiments, galleryCounts, galleryFilters, type GalleryFilter } from "./registry";

const counts = galleryCounts();

export default function PlaygroundIndex() {
  const { language } = useLanguage();
  const th = language === "th";
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const visible = filterExperiments(filter);
  return (
    <>
      <div className="lab-heading">
        <h1 lang="en" className="contact-title">Playground<span>.</span></h1>
        <p>{th
          ? "ปั้นรูปทรงด้วยเสียง ขยับอนุภาค หรือลองเปลี่ยนแรงโน้มถ่วง เลือกการทดลองแล้วปรับค่าดูผลได้ทันที"
          : "Sculpt with sound, steer particles or change the pull of gravity. Pick an experiment and see how it responds."}</p>
      </div>
      <section aria-labelledby="experiment-heading" id="experiment-index">
        <h2 id="experiment-heading" className="sr-only">{th ? "สำรวจตามหมวดหมู่" : "Explore by discipline"}</h2>
        <div className="filters lab-filters" role="group" aria-label={th ? "กรองหมวดหมู่การทดลอง" : "Filter experiments by category"}>
          {galleryFilters.map(item => (
            <button key={item} type="button" aria-pressed={item === filter} onClick={() => setFilter(item)}>
              {item === "all" ? (th ? "ทั้งหมด" : "All") : categories[item][language]}
              <span aria-hidden> {counts[item]}</span>
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {th ? "แสดง" : "Showing"} {visible.length} / {counts.all}
        </p>
        <ul key={filter} data-testid="experiment-gallery" className="grid list-none grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map(item => (
            <li key={item.slug} className="min-w-0 motion-safe:animate-fade-up">
              <ExperimentCard experiment={item} language={language} />
            </li>
          ))}
        </ul>
        {!visible.length && <button type="button" className="action" onClick={() => setFilter("all")}>
          {th ? "แสดงทั้งหมด" : "Show all experiments"}
        </button>}
      </section>
    </>
  );
}
