-- Run this once against your Postgres database (Neon / Vercel Postgres)
-- e.g. psql "$POSTGRES_URL" -f db/schema.sql

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  img_id TEXT NOT NULL,
  image_url TEXT,
  href TEXT NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL,
  paragraphs TEXT[] NOT NULL DEFAULT '{}',
  stack TEXT[] NOT NULL DEFAULT '{}',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS link_clicks (
  id SERIAL PRIMARY KEY,
  link_name TEXT NOT NULL, -- 'GitHub' | 'LinkedIn' | 'Twitter'
  url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS page_views (
  id SERIAL PRIMARY KEY,
  path TEXT NOT NULL DEFAULT '/',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed the six original projects so the site isn't empty on first load.
INSERT INTO projects (img_id, href, name, tagline, paragraphs, stack, sort_order)
VALUES
  ('proj-knight', 'https://github.com/', 'Legends of the Knight', 'My first step into building interactive experiences.',
    ARRAY['A 2D adventure game built with C++ and Raylib, exploring game development fundamentals, graphics programming, object-oriented design, and interactive systems.'],
    ARRAY['C++','Raylib','Game Development'], 1),
  ('proj-safarsmart', 'https://github.com/', 'SafarSmart', 'From concepts to complete applications.',
    ARRAY['A travel intelligence platform designed to provide users with a smarter way to explore destinations through a structured software solution.'],
    ARRAY['Java','JavaFX','MySQL','Object-Oriented Programming'], 2),
  ('proj-chronicle', 'https://github.com/', 'The Ancient Chronicle', 'Creating immersive digital experiences.',
    ARRAY['A storytelling-focused web experience combining design, technology, and interactive elements to create a unique user journey.'],
    ARRAY['Web Development','UI/UX','AI-assisted Development'], 3),
  ('proj-codeintel', 'https://github.com/', 'CodeIntel', 'Helping developers understand complex software.',
    ARRAY['A code repository exploration tool designed to simplify navigation through large codebases by helping developers understand project structures and relationships between different components.'],
    ARRAY['Software Architecture','Code Analysis','Developer Tools'], 4),
  ('proj-aegis', 'https://github.com/', 'Aegis AI Assistant', 'Exploring the future of personal computing.',
    ARRAY['A personal AI assistant built around a locally running language model, providing a private and customizable interface for interacting with AI systems.'],
    ARRAY['Local LLMs','AI Backend','Systems Interface Design'], 5),
  ('proj-studentos', 'https://github.com/', 'Student OS', 'Building a digital environment for student life.',
    ARRAY['A productivity ecosystem designed to bring academic management, focus tools, planning, and intelligent assistance into one unified platform.'],
    ARRAY['Full Stack Development','AI','Product Design'], 6)
ON CONFLICT DO NOTHING;
