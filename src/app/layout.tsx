import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { profile } from "@/lib/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
          <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 text-sm sm:px-6">
            <Link href="/" className="font-mono font-semibold text-foreground">
              aravind<span className="text-accent">.ai</span>
            </Link>
            <div className="flex gap-4 text-muted sm:gap-6">
              <Link href="/#work" className="hover:text-foreground">Work</Link>
              <Link href="/#experience" className="hover:text-foreground">Experience</Link>
              <a href={profile.resume} className="hover:text-foreground">Resume</a>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-4xl px-4 sm:px-6">{children}</main>
        <footer className="mx-auto max-w-4xl px-4 py-10 text-sm text-muted sm:px-6">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </body>
    </html>
  );
}
