"use client";

import { useEffect, useRef, useState } from "react";

const SKILL_GROUPS = [
  { label: "Languages", items: ["C++", "Java", "Python", "JavaScript", "SQL"] },
  { label: "Frameworks & Libraries", items: ["Raylib", "JavaFX", "React", "Node.js"] },
  { label: "Tools", items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "MySQL", "Figma"] },
  { label: "Interests", items: ["Artificial Intelligence", "Full-Stack Development", "System Design", "UI/UX", "Developer Tools"] },
];

export default function Skills() {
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

  return (
    <section id="skills" ref={ref} style={{ padding: "100px clamp(20px,6vw,80px) 140px", maxWidth: 1000, margin: "0 auto" }}>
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
        Skills
      </div>
      <h2 style={{ fontSize: "clamp(32px,4vw,52px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, margin: "0 0 48px" }}>
        The toolkit.
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        {SKILL_GROUPS.map((group, i) => (
          <div
            key={group.label}
            style={{
              opacity: 0,
              animation: revealed ? `fadeUp 0.7s cubic-bezier(.16,1,.3,1) ${i * 130}ms both` : "none",
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "oklch(0.55 0 0)",
                marginBottom: 14,
              }}
            >
              {group.label}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {group.items.map((skill) => (
                <div
                  key={skill}
                  style={{
                    padding: "12px 22px",
                    borderRadius: 980,
                    border: "1px solid oklch(0 0 0 / 0.14)",
                    fontSize: 15,
                    fontWeight: 500,
                    color: "oklch(0.2 0 0)",
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
