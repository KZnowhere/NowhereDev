"use client";

import { useEffect, useState } from "react";

// Track the last section above a line just below the sticky header, including
// sections taller than the viewport and short sections at the end of the page.
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length) return;
    let frame = 0;
    function measure() {
      frame = 0;
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const position = Math.max(120, innerHeight * .28);
      const section = elements.filter(el => bottom || el.getBoundingClientRect().top <= position).pop();
      setActive(section?.id ?? ids[0]);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      observer.disconnect();
    };
  }, [ids]);
  return active;
}
