import { Globe, Mail, MessageSquare, Share2, Sprout } from "lucide-react";
import { GAME_LOGO, OFFICIAL_INFO } from "../data/gameData";
import OptimizedPicture from "./OptimizedPicture";

const FOOTER_LINKS = [
  { href: "#about", label: "About the Game" },
  { href: "#characters", label: "Companion Cast" },
  { href: "#features", label: "Game Features" },
  { href: "#environments", label: "Environments" },
  { href: "#gallery", label: "Gameplay Gallery" },
  { href: "#prebook", label: "Pre-Booking" },
  { href: "#release", label: "Release Info" },
];

const COMMUNITY_CHANNELS = [
  { label: "Steam Community", href: "#release", icon: Globe },
  { label: "Discord Meadow", href: "#prebook", icon: MessageSquare },
  { label: "Press & Updates", href: "#about", icon: Share2 },
  { label: "Mosslight Dispatch", href: "#prebook", icon: Mail },
];

export default function Footer() {
  return (
    <footer className="bg-[#262E30] text-[#DCE0D2]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <OptimizedPicture
                webp={GAME_LOGO.webp}
                fallback={GAME_LOGO.png}
                alt={GAME_LOGO.alt}
                width={GAME_LOGO.width}
                height={GAME_LOGO.height}
                loading="lazy"
                className="h-14 w-auto"
              />
              <div>
                <p className="font-pixel text-xl text-[#FAF6EA]">{OFFICIAL_INFO.title}</p>
                <p className="font-pixel text-xs uppercase tracking-wider text-[#A4C263]">
                  Developed by {OFFICIAL_INFO.developer}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C1C8B9]">
              {OFFICIAL_INFO.tagline} A cozy, single-player pixel-art adventure releasing free on{" "}
              {OFFICIAL_INFO.platforms.join(" and ")} on {OFFICIAL_INFO.releaseDate} at{" "}
              {OFFICIAL_INFO.releaseTime}.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#67835C]/50 bg-[#353738] px-3.5 py-2 font-pixel text-xs text-[#DFF0BB]">
              <Sprout className="h-4 w-4" aria-hidden="true" />
              <span>Free to Play • Single Player • 24 Feb 2027</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-pixel text-xs uppercase tracking-[0.2em] text-[#EEBA77]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#C1C8B9] transition-colors hover:text-[#FAF6EA]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social / Storefront Links */}
          <div className="md:col-span-4">
            <h3 className="font-pixel text-xs uppercase tracking-[0.2em] text-[#EEBA77]">
              Community & Platforms
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {COMMUNITY_CHANNELS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-2.5 rounded-xl border border-[#545959]/60 bg-[#353738]/70 px-3.5 py-2.5 text-sm text-[#DCE0D2] transition-colors hover:border-[#A4C263] hover:text-[#FAF6EA]"
                >
                  <Icon className="h-4 w-4 text-[#A4C263]" aria-hidden="true" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#545959]/50 pt-7 text-xs text-[#9DA89A] sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {OFFICIAL_INFO.developer}. {OFFICIAL_INFO.title} is an original fictional
            indie game promotional showcase.
          </p>
          <p className="font-pixel text-[11px] uppercase tracking-wider text-[#C1C8B9]">
            Steam &bull; Epic Games Store &bull; Free Release
          </p>
        </div>
      </div>
    </footer>
  );
}
