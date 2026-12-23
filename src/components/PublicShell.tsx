import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import { ViewTransition } from "react";
import { profile } from "@/lib/content";
import "./public/public.css";

const pageMotion = { open: "page-open", back: "page-back", default: "none" };
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--archivo" });

export function publicMetadata(title: string, description: string, url: string): Metadata {
  const images = [{ url: "/share", width: 1200, height: 630, alt: "Aravind Sabapathy, AI Engineer" }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: profile.name, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    // Must stay outside every DOM node, or React never runs enter and exit.
    <ViewTransition enter={pageMotion} exit={pageMotion} default="none">
      <div className={`public ${archivo.variable}`}>
        <a href="#main-content" className="skip">Skip to content</a>
        <header className="top">
          <div className="wrap">
            <Link href="/" className="name">{profile.name}</Link>
            <nav aria-label="Primary navigation">
              <Link href="/#work">Work</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/#writing">Writing</Link>
              <Link href="/#skills">Skills</Link>
            </nav>
            <a href={`mailto:${profile.email}`} className="talk">Email me</a>
          </div>
        </header>
        <main id="main-content">{children}</main>
        <footer className="wrap foot">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.resume} download>Résumé</a>
          </span>
        </footer>
      </div>
    </ViewTransition>
  );
}
