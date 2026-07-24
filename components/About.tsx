"use client";

import { useEffect, useRef, useState } from "react";

const KW = "oklch(0.95 0 0)";
const STR = "oklch(0.75 0.1 65)";
const PLAIN = "oklch(0.8 0 0)";
const PUNCT = "oklch(0.62 0 0)";

const CODE_LINES: { tokens: [string, string, number][] }[] = [
  { tokens: [["const ", KW, 600], ["haram", PLAIN, 400], [" = {", PUNCT, 400]] },
  { tokens: [["    name: ", PLAIN, 400], ["'Haram Shahzad'", STR, 400], [",", PUNCT, 400]] },
  { tokens: [["    focus: ", PLAIN, 400], ["'Systems · AI · Design'", STR, 400], [",", PUNCT, 400]] },
  { tokens: [["    based: ", PLAIN, 400], ["'NUST, Pakistan'", STR, 400], [",", PUNCT, 400]] },
  { tokens: [["    values: ", PLAIN, 400], ["[", PUNCT, 400], ["'craft', 'curiosity', 'scale'", STR, 400], ["],", PUNCT, 400]] },
  { tokens: [["}", PUNCT, 400]] },
  { tokens: [["async function ", KW, 600], ["build", PLAIN, 400], ["(idea) {", PUNCT, 400]] },
  { tokens: [["    const ", KW, 600], ["architecture", PLAIN, 400], [" = ", PUNCT, 400], ["await ", KW, 600], ["design(idea);", PLAIN, 400]] },
  { tokens: [["    const ", KW, 600], ["product", PLAIN, 400], [" = ", PUNCT, 400], ["await ", KW, 600], ["ship(architecture);", PLAIN, 400]] },
  { tokens: [["    return ", KW, 600], ["product.users.feel(", PLAIN, 400], ["'wonder'", STR, 400], [");", PLAIN, 400]] },
  { tokens: [["}", PUNCT, 400]] },
];

export default function About() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const codeStep = (li: number, ci: number) => {
      const lineText = CODE_LINES[li].tokens.map((t) => t[0]).join("");
      const nextCi = ci + 1;
      setLineIdx(li);
      setCharIdx(nextCi);
      if (nextCi >= lineText.length) {
        const nextLi = li + 1;
        if (nextLi >= CODE_LINES.length) {
          setLineIdx(CODE_LINES.length);
          return;
        }
        timerRef.current = setTimeout(() => codeStep(nextLi, 0), 200);
      } else {
        timerRef.current = setTimeout(() => codeStep(li, nextCi), 15);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !startedRef.current) {
          startedRef.current = true;
          timerRef.current = setTimeout(() => codeStep(0, 0), 300);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (aboutRef.current) observer.observe(aboutRef.current);

    return () => {
      clearTimeout(timerRef.current);
      observer.disconnect();
    };
  }, []);

  const rendered: { num: number; cursor: boolean; tokens: { text: string; color: string; weight: number }[] }[] = [];
  for (let i = 0; i < CODE_LINES.length; i++) {
    if (i < lineIdx) {
      rendered.push({
        num: i + 1,
        cursor: i === CODE_LINES.length - 1,
        tokens: CODE_LINES[i].tokens.map((t) => ({ text: t[0], color: t[1], weight: t[2] })),
      });
    } else if (i === lineIdx) {
      const lineText = CODE_LINES[i].tokens.map((t) => t[0]).join("");
      rendered.push({
        num: i + 1,
        cursor: true,
        tokens: [{ text: lineText.slice(0, charIdx), color: PLAIN, weight: 400 }],
      });
    }
  }

  return (
    <section
      id="about"
      ref={aboutRef}
      style={{
        padding: "140px clamp(20px,6vw,80px)",
        maxWidth: 1300,
        margin: "0 auto",
        display: "flex",
        gap: "clamp(24px,5vw,72px)",
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <div style={{ flex: "1 1 480px", minWidth: 300 }}>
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
          About
        </div>
        <h2
          style={{
            fontSize: "clamp(32px,4vw,52px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            margin: "0 0 28px",
          }}
        >
          Who I Am
        </h2>
        <p
          style={{
            fontSize: "clamp(17px,1.5vw,20px)",
            lineHeight: 1.75,
            color: "oklch(0.4 0 0)",
            maxWidth: 760,
            margin: "0 0 20px",
          }}
        >
          I am a Computer Science student at NUST with a passion for software
          engineering, artificial intelligence, and building products that
          make an impact. My journey revolves around understanding how
          technology works, experimenting with new ideas, and turning
          concepts into real-world applications.
        </p>
        <p
          style={{
            fontSize: "clamp(17px,1.5vw,20px)",
            lineHeight: 1.75,
            color: "oklch(0.4 0 0)",
            maxWidth: 760,
          }}
        >
          From developing games in C++ to designing full-stack applications,
          I enjoy exploring every layer of technology. I believe the best
          engineers are not just people who write code, but people who
          understand problems and create elegant solutions.
        </p>
      </div>

      <div style={{ flex: "1 1 380px", minWidth: 280, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", width: "100%", maxWidth: 440 }}>
          <div
            style={{
              position: "relative",
              background: "oklch(0.11 0 0)",
              borderRadius: "16px 16px 6px 6px",
              padding: "14px 14px 10px",
              boxShadow: "0 40px 90px -30px oklch(0 0 0 / 0.45)",
              border: "1px solid oklch(1 0 0 / 0.08)",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 5,
                left: "50%",
                transform: "translateX(-50%)",
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "oklch(0.25 0 0)",
                boxShadow: "inset 0 0 0 1px oklch(1 0 0 / 0.06)",
              }}
            />
            <div
              style={{
                background: "oklch(0.13 0 0)",
                borderRadius: 6,
                padding: "14px 16px 16px",
                height: 310,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  fontFamily: "ui-monospace, Menlo, monospace",
                  fontSize: 11,
                  color: "oklch(0.6 0 0)",
                  background: "oklch(1 0 0 / 0.06)",
                  padding: "4px 10px",
                  borderRadius: "6px 6px 0 0",
                  marginBottom: 10,
                }}
              >
                haram.ts
              </div>
              <div
                style={{
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: 12.5,
                  lineHeight: 1.9,
                }}
              >
                {rendered.map((ln) => (
                  <div key={ln.num}>
                    <span style={{ color: "oklch(0.4 0 0)" }}>{ln.num}</span>
                    &nbsp;&nbsp;
                    {ln.tokens.map((tok, ti) => (
                      <span key={ti} style={{ color: tok.color, fontWeight: tok.weight }}>
                        {tok.text}
                      </span>
                    ))}
                    {ln.cursor && (
                      <span
                        style={{
                          display: "inline-block",
                          width: "0.5em",
                          height: "1em",
                          verticalAlign: "text-bottom",
                          background: "oklch(0.85 0 0)",
                          animation: "blinkCursor 0.9s step-end infinite",
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              height: 5,
              background: "linear-gradient(180deg, oklch(0.2 0 0), oklch(0.08 0 0))",
              borderRadius: "0 0 3px 3px",
            }}
          />
          <div
            style={{
              height: 16,
              background: "linear-gradient(180deg, oklch(0.87 0 0), oklch(0.76 0 0))",
              clipPath: "polygon(3% 0, 97% 0, 100% 100%, 0% 100%)",
              boxShadow: "0 10px 18px -8px oklch(0 0 0 / 0.35)",
            }}
          />
          <div
            style={{
              width: "24%",
              height: 5,
              margin: "0 auto",
              background: "oklch(0.72 0 0)",
              borderRadius: "0 0 6px 6px",
            }}
          />
        </div>
      </div>
    </section>
  );
}
