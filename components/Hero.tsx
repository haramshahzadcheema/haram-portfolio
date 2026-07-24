"use client";

import { useEffect, useRef, useState } from "react";

const L1 = "Haram Shahzad.";
const L2 = "Building ideas into";
const L3 = "digital experiences.";
const INTRO =
  "I don't just write programs. I build solutions, explore new technologies, and transform ideas into products that people can interact with.";

type Phase = "l1" | "l2" | "l3" | "intro" | "done";

function Cursor() {
  return (
    <span
      style={{
        display: "inline-block",
        width: "0.06em",
        marginLeft: "2px",
        borderRight: "3px solid currentColor",
        animation: "blinkCursor 0.9s step-end infinite",
      }}
    >
      &nbsp;
    </span>
  );
}

export default function Hero() {
  const [phase, setPhase] = useState<Phase>("l1");
  const [typed, setTyped] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const sequence: { key: Phase; text: string; speed: number }[] = [
      { key: "l1", text: L1, speed: 45 },
      { key: "l2", text: L2, speed: 40 },
      { key: "l3", text: L3, speed: 40 },
      { key: "intro", text: INTRO, speed: 14 },
    ];
    let seqIndex = 0;
    let charIndex = 0;

    const step = () => {
      const cur = sequence[seqIndex];
      charIndex++;
      setPhase(cur.key);
      setTyped(charIndex);
      if (charIndex >= cur.text.length) {
        seqIndex++;
        charIndex = 0;
        if (seqIndex >= sequence.length) {
          setPhase("done");
          return;
        }
        timerRef.current = setTimeout(step, 260);
      } else {
        timerRef.current = setTimeout(step, sequence[seqIndex].speed);
      }
    };
    timerRef.current = setTimeout(step, 300);
    return () => clearTimeout(timerRef.current);
  }, []);

  const order: Phase[] = ["l1", "l2", "l3", "intro", "done"];
  const doneWith = (key: Phase) => order.indexOf(phase) > order.indexOf(key);

  const line1 = phase === "l1" ? L1.slice(0, typed) : doneWith("l1") ? L1 : "";
  const line2 = phase === "l2" ? L2.slice(0, typed) : doneWith("l2") ? L2 : "";
  const line3 = phase === "l3" ? L3.slice(0, typed) : doneWith("l3") ? L3 : "";
  const introText =
    phase === "intro" ? INTRO.slice(0, typed) : doneWith("intro") ? INTRO : "";

  return (
    <section
      style={{
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        padding: "120px clamp(20px,6vw,80px) 60px",
        gap: "clamp(24px,5vw,80px)",
        flexWrap: "wrap",
        maxWidth: 1400,
        margin: "0 auto",
      }}
    >
      <div style={{ flex: "1 1 480px", minWidth: 300 }}>
        <h1
          style={{
            fontSize: "clamp(44px, 6.5vw, 92px)",
            lineHeight: 0.98,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            margin: "0 0 24px",
            minHeight: "3.2em",
          }}
        >
          <span style={{ display: "block" }}>
            {line1}
            {phase === "l1" && <Cursor />}
          </span>
          <span style={{ display: "block" }}>
            {line2}
            {phase === "l2" && <Cursor />}
          </span>
          <span style={{ display: "block" }}>
            {line3}
            {phase === "l3" && <Cursor />}
          </span>
        </h1>
        <p
          style={{
            fontSize: "clamp(17px,1.6vw,21px)",
            lineHeight: 1.6,
            color: "oklch(0.4 0 0)",
            maxWidth: 520,
            margin: "0 0 40px",
            fontWeight: 500,
            textAlign: "justify",
            minHeight: "5em",
          }}
        >
          {introText}
          {phase === "intro" && <Cursor />}
        </p>
        <div
          style={{
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            opacity: phase === "done" ? 1 : 0,
            transition: "opacity 0.6s ease",
          }}
        >
          <a
            href="#work"
            style={{
              textDecoration: "none",
              padding: "14px 28px",
              borderRadius: 980,
              background: "oklch(0.15 0 0)",
              color: "oklch(0.99 0 0)",
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            See the work
          </a>
          <a
            href="#contact"
            style={{
              textDecoration: "none",
              padding: "14px 28px",
              borderRadius: 980,
              border: "1px solid oklch(0 0 0 / 0.18)",
              color: "oklch(0.15 0 0)",
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            Get in touch
          </a>
        </div>
      </div>

      <div
        style={{
          flex: "1 1 360px",
          minWidth: 280,
          alignSelf: "stretch",
          display: "flex",
          animation: "fadeUp 1.1s cubic-bezier(.16,1,.3,1) both",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: 460,
            aspectRatio: "0.6",
            margin: "0 auto",
            borderRadius: 32,
            border: "1px solid oklch(0 0 0 / 0.08)",
            boxShadow: "0 30px 80px -30px oklch(0 0 0 / 0.25)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/uploads/hero-portrait.png"
            alt="Haram Shahzad Cheema"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      </div>
    </section>
  );
}
