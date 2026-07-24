"use client";

import { useState } from "react";

const FAQ = [
  {
    q: "What am I currently learning?",
    a: "I'm currently diving deeper into AI engineering, system design, full-stack development, and scalable software architecture, while continuously building projects that challenge me to grow. Right now that means large language models, cloud computing, mobile development, and cybersecurity fundamentals.",
  },
  {
    q: "What's beyond the code for me?",
    a: "Public speaking, cricket, netball, game development, reading, building side projects, and photography. I like exploring new technology outside of any assignment too. People hire people, not GitHub repositories with legs.",
  },
  {
    q: "What's my philosophy on building software?",
    a: "I believe great software isn't just functional. It's intuitive, thoughtful, and built with the people using it in mind. Every project is another opportunity to learn, improve, and create something meaningful.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="writing" style={{ padding: "100px clamp(20px,6vw,80px) 140px", maxWidth: 1000, margin: "0 auto" }}>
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
        More About Me
      </div>
      <h2 style={{ fontSize: "clamp(32px,4vw,52px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, margin: "0 0 48px" }}>
        Things people usually ask me.
      </h2>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {FAQ.map((item, idx) => {
          const isOpen = open === idx;
          return (
            <div key={idx} style={{ borderTop: "1px solid oklch(0 0 0 / 0.1)" }}>
              <div
                onClick={() => setOpen(isOpen ? null : idx)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                  padding: "26px 0",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: 19, fontWeight: 600 }}>{item.q}</div>
                <div
                  style={{
                    fontSize: 20,
                    color: "oklch(0.5 0 0)",
                    flexShrink: 0,
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                  }}
                >
                  +
                </div>
              </div>
              <div style={{ maxHeight: isOpen ? 400 : 0, overflow: "hidden", transition: "max-height 0.4s cubic-bezier(.16,1,.3,1)" }}>
                <div style={{ fontSize: 16, lineHeight: 1.75, color: "oklch(0.42 0 0)", paddingBottom: 26, maxWidth: 700 }}>
                  {item.a}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <p
        style={{
          marginTop: 56,
          textAlign: "center",
          fontSize: "clamp(22px,2.6vw,32px)",
          fontWeight: 700,
          letterSpacing: "-0.01em",
          color: "oklch(0.15 0 0)",
          lineHeight: 1.5,
          maxWidth: 720,
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        Got a question, an idea, or just want to talk shop? I&apos;m one message away, no forms, no bots.
      </p>
    </section>
  );
}
