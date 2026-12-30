"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { useActiveSection } from "@/lib/useActiveSection";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useLanguage } from "@/components/providers/LanguageProvider";
import Wordmark from "./Wordmark";

const sections = ["home", "projects", "activity", "about", "capabilities", "journey", "contact"];

export default function Navbar() {
  const home = usePathname() === "/";
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const { language, setLanguage } = useLanguage();
  const th = language === "th";
  const current = useActiveSection(sections);
  const active = ["capabilities", "journey"].includes(current) ? "about"
    : current === "activity" ? "projects" : current;

  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia("(min-width: 960px)");
    const close = () => setOpen(false);
    const outside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);

  const linkTo = (hash: string) => home ? hash : "/" + hash;

  return (
    <header ref={header} className="site-head">
      <nav className="wrap head-inner" aria-label={th ? "เมนูหลัก" : "Main navigation"}>
        <Link href={linkTo("#home")} onClick={() => setOpen(false)} aria-label="NowhereDev home">
          <Wordmark />
        </Link>
        <div className="nav-actions">
          <div className="languages" role="group" aria-label={th ? "ภาษา" : "Language"}>
            {(["en", "th"] as const).map((locale) => (
              <button key={locale} type="button" lang={locale} aria-pressed={language === locale}
                onClick={() => setLanguage(locale)}>{locale.toUpperCase()}</button>
            ))}
          </div>
          <ThemeToggle />
          <Link className="talk-link" href={linkTo("#contact")} onClick={() => setOpen(false)}>
            {th ? "ติดต่อผม" : "Let’s talk"} <ArrowUpRight size={16} aria-hidden />
          </Link>
          <button ref={toggle} type="button" className="nav-icon menu-toggle" aria-expanded={open}
            aria-label={th ? (open ? "ปิดเมนู" : "เปิดเมนู") : (open ? "Close menu" : "Open menu")}
            aria-controls="nav-links" onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <div id="nav-links" className="nav-links" data-open={open}>
          {siteConfig.navLinks.map(({ href, label }) => href.startsWith("#") ? (
            <Link key={href} href={linkTo(href)}
              aria-current={home && href === "#" + active ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {label[language]}
            </Link>
          ) : (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer"
              onClick={() => setOpen(false)}>
              {label[language]} <ArrowUpRight size={14} aria-hidden />
            </a>
          ))}
          <Link className="menu-contact" href={linkTo("#contact")} onClick={() => setOpen(false)}>
            {th ? "ติดต่อผม" : "Let’s talk"} <ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
      </nav>
    </header>
  );
}
