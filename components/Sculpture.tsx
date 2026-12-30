"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { createSculpture } from "@/lib/sculpture";
import { useLanguage } from "./providers/LanguageProvider";

const scenes = ["Particle Knot", "Ripple Shell", "Infinity Loop"];

export default function Sculpture() {
  const { language } = useLanguage();
  const th = language === "th";
  const canvas = useRef<HTMLCanvasElement>(null);
  const [scene, setScene] = useState(0);
  const [running, setRunning] = useState(false);
  const [ready, setReady] = useState(false);
  const player = useRef<{ refresh: () => void; play: (value: boolean) => void; select: (index: number) => void }>();

  // A paused WebGL frame drawn while the canvas is hidden can be discarded
  // by WebKit. Repaint after React has made the canvas visible.
  useEffect(() => {
    if (ready) player.current?.refresh();
  }, [ready]);

  useEffect(() => {
    const el = canvas.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let renderer = createSculpture(el);
    if (!renderer) return;

    let playing = !motion.matches;
    let visible = false;
    let frame = 0, last = 0, seconds = 0, index = 0;
    let yaw = 0, pitch = 0;
    let drag: { x: number; y: number; yaw: number; pitch: number; id: number } | null = null;

    function draw() {
      renderer?.draw(index, seconds, yaw, pitch);
    }
    function tick(now: number) {
      if (now - last >= 1000 / 30 - 1) {
        seconds += Math.min(60, now - last) / 1000;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (!visible || !renderer || document.hidden) return;
      draw();
      if (playing && !drag) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function play(value: boolean) {
      playing = value;
      setRunning(value);
      sync();
    }
    function select(value: number) {
      index = value;
      yaw = pitch = seconds = 0;
      sync();
    }
    player.current = { refresh: sync, play, select };
    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      drag = { x: event.clientX, y: event.clientY, yaw, pitch, id: event.pointerId };
      el.setPointerCapture(event.pointerId);
      sync();
    }
    function move(event: PointerEvent) {
      if (!drag || drag.id !== event.pointerId) return;
      yaw = drag.yaw - (event.clientX - drag.x) * .008;
      pitch = drag.pitch + (event.clientY - drag.y) * .008;
      draw();
    }
    function end(event: PointerEvent) {
      if (drag?.id !== event.pointerId) return;
      drag = null;
      sync();
    }
    function key(event: KeyboardEvent) {
      switch (event.key) {
        case "ArrowLeft": yaw += .2; break;
        case "ArrowRight": yaw -= .2; break;
        case "ArrowUp": pitch -= .2; break;
        case "ArrowDown": pitch += .2; break;
        case "Home": select(index); break;
        default: return;
      }
      event.preventDefault();
      draw();
    }
    function preferences() { play(!motion.matches); }
    function lost(event: Event) {
      event.preventDefault();
      renderer?.dispose();
      renderer = null;
      setReady(false);
      sync();
    }
    function restored() {
      renderer = createSculpture(el);
      setReady(!!renderer);
      sync();
    }

    const size = new ResizeObserver(([entry]) => {
      const pixels = Math.min(1024, Math.round(entry.contentRect.width * Math.max(devicePixelRatio, 1.5)));
      if (!pixels || pixels === el.width) return;
      el.width = el.height = pixels;
      sync();
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
      if (visible && renderer) setReady(true);
    });
    size.observe(el);
    view.observe(el);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("lostpointercapture", end);
    el.addEventListener("keydown", key);
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", restored);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", preferences);
    setRunning(playing);
    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      size.disconnect();
      renderer?.dispose();
      player.current = undefined;
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("lostpointercapture", end);
      el.removeEventListener("keydown", key);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", restored);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", preferences);
    };
  }, []);

  const cycle = (direction: number) => {
    const next = (scene + direction + scenes.length) % scenes.length;
    setScene(next);
    player.current?.select(next);
  };
  const animateLabel = running ? (th ? "หยุดภาพเคลื่อนไหว" : "Pause animation")
    : (th ? "เล่นภาพเคลื่อนไหว" : "Play animation");
  const rotateLabel = th ? "ลากหรือใช้ปุ่มลูกศรเพื่อหมุน กด Home เพื่อเริ่มใหม่"
    : "Drag or use arrow keys to rotate. Press Home to reset.";

  return (
    <>
      <div className="sculpture">
        <div className="sculpture-art" style={{ backgroundImage: ready ? undefined : `url(/particles/${scene}.webp)` }}>
          <canvas ref={canvas} width={800} height={800} role="img" tabIndex={ready ? 0 : -1}
            aria-label={ready ? scenes[scene] + ". " + rotateLabel : scenes[scene]}
            title={ready ? rotateLabel : undefined} style={{ opacity: ready ? 1 : 0 }} />
        </div>
      </div>
      <div className="art-bar" role="group" aria-label={th ? "ควบคุมภาพสามมิติ" : "Sculpture controls"}>
        <span className="art-caption" aria-live="polite" lang="en">
          <span>0{scene + 1}</span> {scenes[scene]}
        </span>
        <button type="button" onClick={() => cycle(-1)} aria-label={th ? "รูปทรงก่อนหน้า" : "Previous shape"}>
          <ArrowLeft size={16} />
        </button>
        {ready && <button type="button" onClick={() => player.current?.play(!running)}
          aria-label={animateLabel} title={animateLabel}>
          {running ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </button>}
        <button type="button" onClick={() => cycle(1)} aria-label={th ? "รูปทรงถัดไป" : "Next shape"}>
          <ArrowRight size={16} />
        </button>
      </div>
    </>
  );
}
