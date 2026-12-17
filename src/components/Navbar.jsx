import { useState } from "react";
import { Menu, X, Sprout } from "lucide-react";
import { GAME_LOGO } from "../data/gameData";
import OptimizedPicture from "./OptimizedPicture";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#characters", label: "Companions" },
  { href: "#features", label: "Features" },
  { href: "#environments", label: "Worlds" },
  { href: "#gallery", label: "Gallery" },
  { href: "#release", label: "Release" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#C49A6C]/45 bg-[#FAF6EA]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67835C]"
        >
          <OptimizedPicture
            webp={GAME_LOGO.webp}
            fallback={GAME_LOGO.png}
            alt={GAME_LOGO.alt}
            width={GAME_LOGO.width}
            height={GAME_LOGO.height}
            loading="eager"
            className="h-11 w-auto transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-pixel text-base tracking-wide text-[#262E30] sm:text-lg">
              Sprouts and Lands
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#67835C]">
              Mosslight Studio
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-sm text-[#545959] transition-colors hover:bg-[#F3E5C2]/70 hover:text-[#262E30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67835C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#prebook"
            className="hidden items-center gap-2 rounded-lg border-2 border-[#566560] bg-[#78A158] px-4 py-2 font-pixel text-xs tracking-wider text-[#FAF6EA] shadow-[0_3px_0_#566560] transition-all hover:-translate-y-0.5 hover:bg-[#67835C] active:translate-y-0 sm:inline-flex"
          >
            <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pre-Book Free</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C49A6C] bg-[#F3E5C2]/60 text-[#262E30] transition-colors hover:bg-[#F3E5C2] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#C49A6C]/40 bg-[#FAF6EA] px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base text-[#353738] transition-colors hover:bg-[#F3E5C2]/70"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#prebook"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg border-2 border-[#566560] bg-[#78A158] px-4 py-2.5 font-pixel text-xs tracking-wider text-[#FAF6EA] shadow-[0_3px_0_#566560]"
              >
                <Sprout className="h-4 w-4" aria-hidden="true" />
                <span>Pre-Book Free</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
