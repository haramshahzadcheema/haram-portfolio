"use client";

import { useEffect, useRef, useState } from "react";

const SOCIAL_LINKS: { name: "GitHub" | "LinkedIn" | "WhatsApp"; href: string }[] = [
  { name: "GitHub", href: "https://github.com/haramshahzadcheema" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/haram-shahzad-070a2b35b/" },
  { name: "WhatsApp", href: "https://wa.me/923120737972" },
];

function trackClick(name: "GitHub" | "LinkedIn" | "WhatsApp", url: string) {
  fetch("/api/track-click", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ linkName: name, url }),
    keepalive: true,
  }).catch(() => {});
}

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const lines = [
    "Have an idea?",
    "Looking for a developer?",
    "Interested in collaborating?",
    "Let's build something meaningful together.",
  ];
  const animFor = (i: number) =>
    revealed
      ? `${i % 2 === 0 ? "slideInLeft" : "slideInRight"} 1.1s cubic-bezier(.16,1,.3,1) ${i * 220}ms both`
      : "none";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Something went wrong. Please try again.");
        return;
      }
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again in a moment.");
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      style={{ padding: "140px clamp(20px,6vw,80px) 160px", maxWidth: 1000, margin: "0 auto", textAlign: "center" }}
    >
      <h2
        style={{
          fontSize: "clamp(24px,5.2vw,72px)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          margin: "0 0 28px",
          whiteSpace: "nowrap",
        }}
      >
        Let&apos;s build something great.
      </h2>
      {lines.map((line, i) => (
        <p
          key={line}
          style={{
            opacity: 0,
            animation: animFor(i),
            fontSize: "clamp(17px,1.6vw,20px)",
            color: "oklch(0.4 0 0)",
            margin: i === lines.length - 1 ? "0 0 40px" : "0 0 8px",
            lineHeight: 1.6,
          }}
        >
          {line}
        </p>
      ))}

      <a
        href="mailto:haramgotnochill@gmail.com"
        style={{
          display: "inline-block",
          textDecoration: "none",
          padding: "16px 36px",
          borderRadius: 980,
          background: "oklch(0.15 0 0)",
          color: "oklch(0.99 0 0)",
          fontWeight: 700,
          fontSize: 16,
        }}
      >
        haramgotnochill@gmail.com
      </a>

      <div style={{ margin: "48px 0", display: "flex", gap: 28, justifyContent: "center", fontSize: 14, color: "oklch(0.5 0 0)" }}>
        {SOCIAL_LINKS.map((l) => (
          <a
            key={l.name}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackClick(l.name, l.href)}
            style={{ color: "inherit", textDecoration: "none" }}
          >
            {l.name}
          </a>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: 780,
          margin: "0 auto",
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "oklch(0.5 0 0)" }}>
          Or send a message directly
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Your name"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            style={{ ...inputStyle, flex: "1 1 240px" }}
          />
          <input
            type="email"
            placeholder="Your email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            style={{ ...inputStyle, flex: "1 1 240px" }}
          />
        </div>
        <textarea
          placeholder="What's on your mind?"
          required
          rows={3}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit", width: "100%", boxSizing: "border-box" }}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          style={{
            padding: "14px 28px",
            borderRadius: 980,
            background: "oklch(0.15 0 0)",
            color: "oklch(0.99 0 0)",
            fontWeight: 600,
            fontSize: 15,
            border: "none",
            cursor: status === "sending" ? "default" : "pointer",
            opacity: status === "sending" ? 0.6 : 1,
            alignSelf: "flex-start",
          }}
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {status === "sent" && (
          <div style={{ fontSize: 14, color: "oklch(0.45 0.12 150)" }}>
            Thanks {"\u2014"} your message is on its way to me.
          </div>
        )}
        {status === "error" && (
          <div style={{ fontSize: 14, color: "oklch(0.5 0.18 25)" }}>{errorMsg}</div>
        )}
      </form>

      <div style={{ marginTop: 80, fontSize: 12.5, color: "oklch(0.65 0 0)" }}>
        Built with intent, one project at a time.
      </div>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "12px 16px",
  borderRadius: 12,
  border: "1px solid oklch(0 0 0 / 0.15)",
  fontSize: 15,
  outline: "none",
  color: "oklch(0.15 0 0)",
  boxSizing: "border-box",
};
