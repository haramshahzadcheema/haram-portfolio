"use client";

import { useEffect, useRef, useState } from "react";

const TIMELINE = [
  {
    period: "September 2025",
    title: "Started Computer Science at NUST",
    paragraphs: [
      "Began my Computer Science journey at NUST, building a foundation in programming and problem-solving.",
    ],
  },
  {
    period: "2025 - 2026",
    title: "Building Projects & Exploring Technology",
    paragraphs: [
      "Turned ideas into real projects, from C++ games in Raylib to full-stack apps.",
    ],
  },
  {
    period: "June 2026",
    title: "Software Development Intern \u2014 Glosix Systems",
    paragraphs: [
      "Interned at Glosix Systems, gaining real-world development and teamwork experience.",
    ],
  },
  {
    period: "Present",
    title: "Continuing to Build",
    paragraphs: [
      "Now exploring AI and product development, building things that make an impact.",
    ],
  },
];

function TimelineItem({ item, idx }: { item: (typeof TIMELINE)[number]; idx: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const words = item.title.split(" ").map((w, i) => ({ text: w, delay: i * 55 }));
  const wordsEnd = words.length * 55 + 200;

  return (
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "140px 1fr",
        gap: 28,
        padding: "32px 0",
        borderTop: "1px solid oklch(0 0 0 / 0.1)",
      }}
    >
      <div style={{ fontSize: 14, fontWeight: 600, color: "oklch(0.55 0 0)" }}>{item.period}</div>
      <div style={{ overflow: "hidden" }}>
        {revealed && (
          <>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>
              {words.map((w, i) => (
                <span
                  key={i}
                  style={{
                    display: "inline-block",
                    opacity: 0,
                    animation: `fallLand 0.7s cubic-bezier(.34,1.56,.64,1) ${w.delay}ms both`,
                    marginRight: "0.28em",
                  }}
                >
                  {w.text}
                </span>
              ))}
            </div>
            {item.paragraphs.map((p, i) => (
              <div
                key={i}
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.7,
                  color: "oklch(0.42 0 0)",
                  marginBottom: 12,
                  opacity: 0,
                  animation: `fallLand 0.6s cubic-bezier(.34,1.56,.64,1) ${wordsEnd + i * 140}ms both`,
                }}
              >
                {p}
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [headingRevealed, setHeadingRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHeadingRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{ padding: "100px clamp(20px,6vw,80px) 140px", maxWidth: 1000, margin: "0 auto" }}
    >
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "oklch(0.5 0 0)",
          marginBottom: 20,
        }}
      >
        Experience
      </div>
      <h2
        style={{
          position: "relative",
          fontSize: "clamp(32px,4vw,52px)",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          margin: "0 0 20px",
          width: "fit-content",
        }}
      >
        {headingRevealed && (
          <>
            <span style={{ display: "inline-block", opacity: 0, animation: "fallLandHeavy 0.85s cubic-bezier(.36,1.2,.6,1) 0ms both", marginRight: "0.28em" }}>The</span>
            <span style={{ display: "inline-block", opacity: 0, animation: "fallLandHeavy 0.85s cubic-bezier(.36,1.2,.6,1) 160ms both", marginRight: "0.28em" }}>Journey</span>
            <span style={{ display: "inline-block", opacity: 0, animation: "fallLandHeavy 0.85s cubic-bezier(.36,1.2,.6,1) 320ms both", marginRight: "0.28em" }}>So</span>
            <span style={{ display: "inline-block", opacity: 0, animation: "fallLandHeavy 0.85s cubic-bezier(.36,1.2,.6,1) 480ms both" }}>Far</span>
            <span style={{ position: "absolute", left: "6%", right: "6%", bottom: -6, height: 2, background: "oklch(0.2 0 0)", transformOrigin: "center", opacity: 0, animation: "crackFlash 0.9s ease-out 640ms both" }} />
            <span style={{ position: "absolute", left: "18%", bottom: -10, width: "16%", height: 2, background: "oklch(0.2 0 0)", transform: "rotate(18deg)", transformOrigin: "left center", opacity: 0, animation: "crackFlash 0.9s ease-out 670ms both" }} />
            <span style={{ position: "absolute", right: "20%", bottom: -9, width: "13%", height: 2, background: "oklch(0.2 0 0)", transform: "rotate(-22deg)", transformOrigin: "right center", opacity: 0, animation: "crackFlash 0.9s ease-out 690ms both" }} />
          </>
        )}
      </h2>
      <p
        style={{
          fontSize: "clamp(16px,1.4vw,18px)",
          color: "oklch(0.45 0 0)",
          maxWidth: 640,
          margin: "0 0 48px",
        }}
      >
        A timeline of learning, building, and growing as a computer science student.
      </p>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {TIMELINE.map((item, idx) => (
          <TimelineItem key={idx} item={item} idx={idx} />
        ))}
      </div>
    </section>
  );
}
