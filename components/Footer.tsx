"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "./providers/LanguageProvider";
import Wordmark from "./Wordmark";

export default function Footer() {
  const { language } = useLanguage();
  const home = usePathname() === "/";
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Link href="/#home"><Wordmark /></Link>
        <span>© {new Date().getFullYear()}</span>
        <a href={siteConfig.socials.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={15} />
        </a>
        <a href={home ? "#home" : "#main-content"}>
          {language === "th" ? "กลับด้านบน" : "Back to top"} <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
