import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Language } from "@/components/providers/LanguageProvider";
import { categories, type Experiment } from "../registry";
import ExperimentArtwork from "./ExperimentArtwork";

export default function ExperimentCard({ experiment, language }: { experiment: Experiment; language: Language }) {
  const th = language === "th";
  return (
    <article className="lab-card" data-slug={experiment.slug}>
      <Link href={`/playground/${experiment.slug}`} prefetch={false}>
        <div className="lab-art">
          <ExperimentArtwork slug={experiment.slug} />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>{categories[experiment.category][language]}</span>
            <span>{experiment.status === "ready"
              ? (th ? "พร้อมเล่น" : "Playable") : (th ? "กำลังพัฒนา" : "In development")}</span>
          </div>
          <h3 className="mt-3 flex items-center justify-between gap-2 text-2xl font-semibold tracking-tight" lang="en">
            {experiment.title} <ArrowUpRight className="shrink-0" size={21} aria-hidden />
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{experiment.description[language]}</p>
        </div>
      </Link>
    </article>
  );
}
