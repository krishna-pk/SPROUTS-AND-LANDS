import { useState } from "react";
import { ArrowRight, Calendar, Compass, Sparkles, Tag } from "lucide-react";
import { GAME_LOGO, OFFICIAL_INFO, PROMO_FRAMES } from "../data/gameData";
import OptimizedPicture from "./OptimizedPicture";

export default function HeroSection() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const currentFrame = PROMO_FRAMES[activeSceneIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#C49A6C]/50 bg-[#262E30] text-[#FAF6EA]"
    >
      {/* Full-bleed atmospheric promotional artwork */}
      <div className="absolute inset-0">
        <OptimizedPicture
          webp={currentFrame.webp}
          fallback={currentFrame.png}
          alt={currentFrame.caption}
          width={currentFrame.width}
          height={currentFrame.height}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-center transition-opacity duration-700"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1E2527]/92 via-[#262E30]/72 to-[#262E30]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1E2527]/90 via-transparent to-[#1E2527]/40"
        />
      </div>

      {/* Subtle ambient fireflies */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="animate-firefly absolute left-[18%] top-[24%] h-2 w-2 rounded-full bg-[#F7EBAA] blur-[1px]" />
        <span
          className="animate-firefly absolute left-[68%] top-[32%] h-2.5 w-2.5 rounded-full bg-[#DFF0BB] blur-[1px]"
          style={{ animationDelay: "1.4s" }}
        />
        <span
          className="animate-firefly absolute left-[82%] top-[58%] h-2 w-2 rounded-full bg-[#EEBA77] blur-[1px]"
          style={{ animationDelay: "2.8s" }}
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 md:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A4C263]/60 bg-[#566560]/80 px-3.5 py-1 font-pixel text-[11px] uppercase tracking-wider text-[#DFF0BB] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {OFFICIAL_INFO.genre}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EEBA77]/60 bg-[#645552]/80 px-3.5 py-1 font-pixel text-[11px] uppercase tracking-wider text-[#F7EBAA] backdrop-blur-sm">
              <Tag className="h-3.5 w-3.5" aria-hidden="true" />
              {OFFICIAL_INFO.price} on Launch
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#99C5DE]/50 bg-[#353738]/80 px-3.5 py-1 font-pixel text-[11px] uppercase tracking-wider text-[#CBE0DE] backdrop-blur-sm">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {OFFICIAL_INFO.releaseDate}
            </span>
          </div>

          <div className="mb-5 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <OptimizedPicture
              webp={GAME_LOGO.webp}
              fallback={GAME_LOGO.png}
              alt={GAME_LOGO.alt}
              width={GAME_LOGO.width}
              height={GAME_LOGO.height}
              loading="eager"
              fetchPriority="high"
              className="animate-float-slow h-28 w-auto drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:h-32"
            />
            <div>
              <p className="font-pixel text-xs uppercase tracking-[0.22em] text-[#DFF0BB]">
                {OFFICIAL_INFO.developer} Presents
              </p>
              <h1 className="mt-1 font-pixel text-4xl leading-tight tracking-tight text-[#FAF6EA] drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-6xl">
                {OFFICIAL_INFO.title}
              </h1>
            </div>
          </div>

          <p className="text-xl italic leading-relaxed text-[#F7EBAA] sm:text-2xl">
            {OFFICIAL_INFO.tagline}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#DCE0D2] sm:text-lg">
            Join five cheerful pixel companions — Lily, Bob, Bat, Honey, and Twinkle — as they
            wander sunlit hills, nurture glowing seedlings, and gently restore wonder to quiet
            meadows.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#prebook"
              className="inline-flex items-center gap-2.5 rounded-xl border-2 border-[#DFF0BB]/70 bg-[#78A158] px-6 py-3.5 font-pixel text-sm tracking-wide text-[#FAF6EA] shadow-[0_4px_0_#44533C,0_12px_28px_rgba(0,0,0,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#8DB15D] active:translate-y-0"
            >
              <span>Pre-Book Now — Free</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#E8CFA6]/55 bg-[#262E30]/75 px-6 py-3.5 font-pixel text-sm tracking-wide text-[#F3E5C2] backdrop-blur-sm transition-all hover:border-[#F7EBAA] hover:bg-[#353738]/90"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Explore the Game</span>
            </a>
          </div>
        </div>

        {/* Interactive Promo Artwork Scene Switcher */}
        <div className="w-full max-w-sm rounded-2xl border-2 border-[#C49A6C]/60 bg-[#262E30]/85 p-4 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-[#C49A6C]/30 pb-2.5">
            <span className="font-pixel text-xs uppercase tracking-wider text-[#EEBA77]">
              Artwork Preview
            </span>
            <span className="font-pixel text-[11px] text-[#DCE0D2]">
              0{activeSceneIndex + 1} / 0{PROMO_FRAMES.length}
            </span>
          </div>
          <p className="mt-2.5 font-pixel text-sm text-[#FAF6EA]">{currentFrame.title}</p>
          <p className="mt-1 text-sm text-[#C1C8B9]">{currentFrame.caption}</p>
          <div className="mt-3.5 grid grid-cols-4 gap-2">
            {PROMO_FRAMES.map((frame, index) => {
              const selected = index === activeSceneIndex;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setActiveSceneIndex(index)}
                  aria-label={`View artwork scene: ${frame.title}`}
                  aria-pressed={selected}
                  className={`group relative overflow-hidden rounded-lg border-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7EBAA] ${
                    selected
                      ? "border-[#F7EBAA] ring-2 ring-[#F7EBAA]/40"
                      : "border-[#6B7470]/60 opacity-75 hover:opacity-100"
                  }`}
                >
                  <OptimizedPicture
                    webp={frame.webp}
                    fallback={frame.png}
                    alt={frame.title}
                    width={frame.width}
                    height={frame.height}
                    loading="eager"
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
