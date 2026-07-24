"use client";

import { useEffect, useState } from "react";

type Project = {
  id: number;
  imgId: string;
  imageUrl: string | null;
  href: string;
  name: string;
  tagline: string;
  paragraphs: string[];
  stack: string[];
};

// Fallback data shown instantly on first paint / if the API/DB isn't reachable yet,
// so the page never looks broken while the DB call is in flight.
const FALLBACK_PROJECTS: Project[] = [
  {
    id: -1, imgId: "proj-knight", imageUrl: null, href: "https://github.com/",
    name: "Legends of the Knight", tagline: "My first step into building interactive experiences.",
    paragraphs: ["A 2D adventure game built with C++ and Raylib, exploring game development fundamentals, graphics programming, object-oriented design, and interactive systems."],
    stack: ["C++", "Raylib", "Game Development"],
  },
  {
    id: -2, imgId: "proj-safarsmart", imageUrl: null, href: "https://github.com/",
    name: "SafarSmart", tagline: "From concepts to complete applications.",
    paragraphs: ["A travel intelligence platform designed to provide users with a smarter way to explore destinations through a structured software solution."],
    stack: ["Java", "JavaFX", "MySQL", "Object-Oriented Programming"],
  },
  {
    id: -3, imgId: "proj-chronicle", imageUrl: null, href: "https://github.com/",
    name: "The Ancient Chronicle", tagline: "Creating immersive digital experiences.",
    paragraphs: ["A storytelling-focused web experience combining design, technology, and interactive elements to create a unique user journey."],
    stack: ["Web Development", "UI/UX", "AI-assisted Development"],
  },
  {
    id: -4, imgId: "proj-codeintel", imageUrl: null, href: "https://github.com/",
    name: "CodeIntel", tagline: "Helping developers understand complex software.",
    paragraphs: ["A code repository exploration tool designed to simplify navigation through large codebases by helping developers understand project structures and relationships between different components."],
    stack: ["Software Architecture", "Code Analysis", "Developer Tools"],
  },
  {
    id: -5, imgId: "proj-aegis", imageUrl: null, href: "https://github.com/",
    name: "Aegis AI Assistant", tagline: "Exploring the future of personal computing.",
    paragraphs: ["A personal AI assistant built around a locally running language model, providing a private and customizable interface for interacting with AI systems."],
    stack: ["Local LLMs", "AI Backend", "Systems Interface Design"],
  },
  {
    id: -6, imgId: "proj-studentos", imageUrl: null, href: "https://github.com/",
    name: "Student OS", tagline: "Building a digital environment for student life.",
    paragraphs: ["A productivity ecosystem designed to bring academic management, focus tools, planning, and intelligent assistance into one unified platform."],
    stack: ["Full Stack Development", "AI", "Product Design"],
  },
];

export default function Work() {
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.projects?.length) setProjects(data.projects);
      })
      .catch(() => {
        // Keep fallback data — the site should never look empty because the DB hiccuped.
      });
  }, []);

  return (
    <section id="work" style={{ padding: "100px clamp(20px,6vw,80px) 140px", maxWidth: 1200, margin: "0 auto" }}>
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
        Work
      </div>
      <h2 style={{ fontSize: "clamp(32px,4vw,52px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, margin: "0 0 20px" }}>
        Things I&apos;ve Built
      </h2>
      <p style={{ fontSize: "clamp(16px,1.4vw,18px)", color: "oklch(0.45 0 0)", maxWidth: 700, margin: "0 0 48px" }}>
        From experiments to real-world applications, each project represents a step in my journey of learning,
        building, and pushing the boundaries of technology.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px,1fr))", gap: 24 }}>
        {projects.map((proj) => (
          <a
            key={proj.id}
            href={proj.href}
            target="_blank"
            rel="noreferrer"
            style={{
              borderRadius: 20,
              overflow: "hidden",
              background: "oklch(0.98 0 0)",
              border: "1px solid oklch(0 0 0 / 0.08)",
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div style={{ aspectRatio: "16/10", background: "oklch(0.94 0 0)" }}>
              {proj.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={proj.imageUrl} alt={proj.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              )}
            </div>
            <div style={{ padding: 22 }}>
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 4 }}>{proj.name}</div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: "oklch(0.55 0 0)", marginBottom: 12 }}>{proj.tagline}</div>
              {proj.paragraphs.map((p, i) => (
                <div key={i} style={{ fontSize: 14.5, lineHeight: 1.65, color: "oklch(0.42 0 0)", marginBottom: 10 }}>
                  {p}
                </div>
              ))}
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "oklch(0.55 0 0)",
                  margin: "14px 0 8px",
                }}
              >
                Tech Stack
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {proj.stack.map((tech, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "5px 12px",
                      borderRadius: 980,
                      border: "1px solid oklch(0 0 0 / 0.12)",
                      fontSize: 12.5,
                      color: "oklch(0.3 0 0)",
                    }}
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
