import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Moon, Sun } from "lucide-react";
import { ENVIRONMENTS } from "../data/gameData";
import OptimizedPicture from "./OptimizedPicture";

export default function EnvironmentsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ENVIRONMENTS[activeIndex];
  const isTwilight =
    current.atmosphere.toLowerCase().includes("twilight") ||
    current.atmosphere.toLowerCase().includes("starlit");

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + ENVIRONMENTS.length) % ENVIRONMENTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % ENVIRONMENTS.length);
  };

  return (
    <section
      id="environments"
      className="border-b border-[#C49A6C]/45 bg-[#262E30] py-20 text-[#FAF6EA] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A4C263]/50 bg-[#566560]/60 px-3.5 py-1 font-pixel text-xs uppercase tracking-wider text-[#DFF0BB]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>World Atlas</span>
            </div>
            <h2 className="mt-4 font-pixel text-3xl text-[#FAF6EA] sm:text-4xl">
              Explore Four Hand-Crafted Realms
            </h2>
            <p className="mt-3 text-base text-[#C1C8B9] sm:text-lg">
              From sunlit terraced windmills to moonlit willow coves, every region shifts naturally
              with time, weather, and gentle ambient life.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous environment"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C49A6C]/60 bg-[#353738] text-[#FAF6EA] transition-colors hover:border-[#F7EBAA] hover:bg-[#474A4B]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="min-w-[4.5rem] text-center font-pixel text-xs text-[#E8CFA6]">
              0{activeIndex + 1} / 0{ENVIRONMENTS.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next environment"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C49A6C]/60 bg-[#353738] text-[#FAF6EA] transition-colors hover:border-[#F7EBAA] hover:bg-[#474A4B]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Featured Environment Showcase */}
        <div className="mt-10 overflow-hidden rounded-2xl border-2 border-[#C49A6C]/65 bg-[#353738] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1E2527]">
            <OptimizedPicture
              key={current.id}
              webp={current.webp}
              fallback={current.png}
              alt={`${current.name} — ${current.biome}`}
              width={current.width}
              height={current.height}
              loading="lazy"
              className="h-full w-full object-cover transition-opacity duration-500"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1E2527] via-[#1E2527]/20 to-transparent"
            />

            <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8CFA6]/50 bg-[#262E30]/85 px-3.5 py-1 font-pixel text-xs text-[#F7EBAA] backdrop-blur-sm">
                {isTwilight ? (
                  <Moon className="h-3.5 w-3.5 text-[#99C5DE]" aria-hidden="true" />
                ) : (
                  <Sun className="h-3.5 w-3.5 text-[#EEBA77]" aria-hidden="true" />
                )}
                <span>{current.atmosphere}</span>
              </span>
              <span className="rounded-full border border-[#A4C263]/50 bg-[#566560]/85 px-3.5 py-1 font-pixel text-xs text-[#DFF0BB] backdrop-blur-sm">
                {current.biome}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <h3 className="font-pixel text-2xl text-[#FAF6EA] sm:text-3xl">{current.name}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#DCE0D2] sm:text-base">
                {current.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {current.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#C49A6C]/50 bg-[#262E30]/80 px-2.5 py-1 font-pixel text-[11px] text-[#E8CFA6] backdrop-blur-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Environment Selector Strip */}
          <div
            role="tablist"
            aria-label="Select world environment"
            className="grid grid-cols-2 gap-3 border-t border-[#C49A6C]/40 bg-[#262E30] p-4 lg:grid-cols-4"
          >
            {ENVIRONMENTS.map((env, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={env.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(index)}
                  className={`group flex flex-col overflow-hidden rounded-xl border-2 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7EBAA] ${
                    selected
                      ? "border-[#A4C263] bg-[#353738]"
                      : "border-[#545959]/60 bg-[#353738]/50 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="relative overflow-hidden">
                    <OptimizedPicture
                      webp={env.webp}
                      fallback={env.png}
                      alt={env.name}
                      width={env.width}
                      height={env.height}
                      loading="lazy"
                      className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-pixel text-[10px] uppercase tracking-wider text-[#EEBA77]">
                      0{index + 1} • {env.atmosphere}
                    </p>
                    <p className="mt-1 truncate font-pixel text-sm text-[#FAF6EA]">{env.name}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
