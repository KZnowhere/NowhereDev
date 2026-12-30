"use client";

import { ArrowUpRight, Facebook, Github, Instagram, Mail, Music2, Youtube } from "lucide-react";
import { FaSteam } from "react-icons/fa";
import { siteConfig } from "@/data/siteConfig";
import { useLanguage } from "./providers/LanguageProvider";

const { socials, contact, about, resumeUrl } = siteConfig;
const profiles = [
  { label: "Email", href: about.email && `mailto:${about.email}`, icon: Mail },
  { label: "Instagram", href: socials.instagram, icon: Instagram },
  { label: "Facebook", href: socials.facebook, icon: Facebook },
  { label: "GitHub", href: socials.github, icon: Github },
  { label: "YouTube", href: socials.youtube, icon: Youtube },
  { label: "TikTok", href: socials.tiktok, icon: Music2 },
  { label: "Steam", href: socials.steam, icon: FaSteam },
].filter(item => item.href);

export default function Contact() {
  const { language } = useLanguage();
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div>
          <h2 id="contact-title" className="contact-title">
            {contact.headline[language]}<span>.</span>
          </h2>
          <p>{contact.description[language]}</p>
          {resumeUrl && <a className="text-link mt-5" href={resumeUrl} target="_blank" rel="noreferrer">
            {language === "th" ? "ดาวน์โหลดเรซูเม่" : "Download résumé"} <ArrowUpRight size={17} />
          </a>}
        </div>
        <div className="profiles">
          {profiles.map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">
              <Icon size={19} aria-hidden /> {label} <ArrowUpRight aria-hidden size={17} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
