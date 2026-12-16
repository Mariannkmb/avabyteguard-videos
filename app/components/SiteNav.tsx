"use client";

// Shared top navigation for every AvaByteGuard page.
// The AI readiness page (public/ai-readiness/index.html) and the identity mystery game
// (public/identity-mystery/index.html) carry static copies of this bar: keep all three in sync.

import Link from "next/link";

type Page = "home" | "ai-readiness" | "identity-mystery" | "games" | "about";

const links: { id: Page; href: string; label: string }[] = [
  { id: "home", href: "/", label: "Home" },
  { id: "ai-readiness", href: "/ai-readiness", label: "AI Readiness" },
  { id: "identity-mystery", href: "/identity-mystery", label: "Identity Mystery" },
  { id: "games", href: "/#games", label: "Games" },
  { id: "about", href: "/about", label: "About" },
];

export default function SiteNav({ current, onNavigate }: { current?: Page; onNavigate?: (href: string) => void }) {
  return (
    <nav className="relative z-10 flex flex-wrap items-center gap-x-8 gap-y-3 px-8 py-6">
      <Link href="/" className="text-3xl font-black text-red-600" onClick={() => onNavigate?.("/")}>
        AVA BYTEGUARD
      </Link>
      {/* The links wrap as one group, so on phones they sit together on a second line */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:gap-x-8">
      {links.map((l) => {
        const isCurrent = l.id === current;
        const promo = l.id === "ai-readiness";
        const className =
          "text-sm hover:text-white " +
          (promo ? "font-semibold text-[#F2B14C]" : isCurrent ? "font-semibold text-white" : "text-gray-300");
        // The readiness check and the mystery game are static pages in /public, so they need a full page load, not client routing.
        const isStatic = promo || l.id === "identity-mystery";
        return isStatic ? (
          <a key={l.id} href={l.href} aria-current={isCurrent ? "page" : undefined} className={className} onClick={() => onNavigate?.(l.href)}>
            {l.label}
          </a>
        ) : (
          <Link key={l.id} href={l.href} aria-current={isCurrent ? "page" : undefined} className={className} onClick={() => onNavigate?.(l.href)}>
            {l.label}
          </Link>
        );
      })}
      </div>
    </nav>
  );
}
