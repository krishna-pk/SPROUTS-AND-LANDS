import { Compass, Sprout, Sun, Users } from "lucide-react";
import { KEY_FEATURES } from "../data/gameData";
import OptimizedPicture from "./OptimizedPicture";

const ICON_MAP = {
  sun: Sun,
  users: Users,
  sprout: Sprout,
  compass: Compass,
};

export default function FeaturesSection() {
  return (
    <section id="features" className="border-b border-[#C49A6C]/45 bg-[#FAF6EA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A4C263] bg-[#DFF0BB]/60 px-3.5 py-1 font-pixel text-xs uppercase tracking-wider text-[#566560]">
            <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Core Experience</span>
          </div>
          <h2 className="mt-4 font-pixel text-3xl text-[#262E30] sm:text-4xl">
            Four Pillars of a Gentle Adventure
          </h2>
          <p className="mt-3 text-base text-[#545959] sm:text-lg">
            Designed for quiet evenings and unhurried discovery, every mechanic invites you to
            slow down and watch your meadow flourish.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {KEY_FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.iconKey] || Sprout;
            return (
              <article
                key={feature.id}
                className="group wood-frame flex flex-col overflow-hidden rounded-2xl bg-[#FAF6EA] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden border-b-2 border-[#C49A6C]/60 bg-[#262E30]">
                  <OptimizedPicture
                    webp={feature.artwork}
                    fallback={feature.artworkFallback}
                    alt={`${feature.title} artwork`}
                    width={1344}
                    height={756}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#262E30]/75 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <span className="rounded-md border border-[#E8CFA6]/60 bg-[#262E30]/85 px-2.5 py-1 font-pixel text-[11px] uppercase tracking-wider text-[#F7EBAA] backdrop-blur-sm">
                      0{index + 1} — {feature.tag}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-[#C49A6C] bg-[#F3E5C2] text-[#67835C]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-pixel text-xl text-[#262E30] sm:text-2xl">
                      {feature.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-[#545959]">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
