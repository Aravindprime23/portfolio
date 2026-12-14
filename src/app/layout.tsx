import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} - ${profile.role}`,
  description: profile.tagline,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-background">Skip to content</a>
        <header className="site-header sticky top-0 z-20 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8" aria-label="Primary navigation">
            <Link href="/" className="font-mono text-sm font-semibold tracking-tight text-foreground">ARAVIND<span className="text-accent">/AI</span></Link>
            <div className="hidden items-center gap-7 text-sm text-muted sm:flex"><Link href="/#work" className="hover:text-accent">Work</Link><Link href="/#about" className="hover:text-accent">About</Link><Link href="/#experience" className="hover:text-accent">Experience</Link></div>
            <a href={`mailto:${profile.email}`} className="rounded-full border border-border px-3 py-1.5 font-mono text-xs text-accent hover:border-accent">Let&apos;s talk -&gt;</a>
          </nav>
        </header>
        <main id="main-content" className="mx-auto max-w-6xl px-5 sm:px-8">{children}</main>
        <footer className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-border px-5 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8"><span>(c) {new Date().getFullYear()} {profile.name}</span><span className="font-mono">Built with curiosity + caffeine</span></footer>
      </body>
    </html>
  );
}
