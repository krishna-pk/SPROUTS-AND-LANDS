import { BookOpen, Gamepad2, HeartHandshake, Sparkles, UserCheck } from "lucide-react";
import { OFFICIAL_INFO, PROMO_FRAMES } from "../data/gameData";
import OptimizedPicture from "./OptimizedPicture";

const DOSSIER_ITEMS = [
  { label: "Developer", value: OFFICIAL_INFO.developer, icon: Sparkles },
  { label: "Genre", value: OFFICIAL_INFO.genre, icon: BookOpen },
  { label: "Game Mode", value: OFFICIAL_INFO.gameMode, icon: UserCheck },
  { label: "Price", value: OFFICIAL_INFO.price, icon: Gamepad2 },
];

export default function AboutSection() {
  const storyArtwork = PROMO_FRAMES[3];

  return (
    <section
      id="about"
      className="relative border-b border-[#C49A6C]/45 bg-[#FAF6EA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A4C263] bg-[#DFF0BB]/60 px-3.5 py-1 font-pixel text-xs uppercase tracking-wider text-[#566560]">
              <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
              <span>About the Game</span>
            </div>

            <h2 className="mt-4 font-pixel text-3xl leading-snug text-[#262E30] sm:text-4xl">
              A Cozy Pixel-Art Adventure Where Every Seedling Tells a Story
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-[#353738]">
              <strong className="font-normal text-[#67835C]">Sprouts and Lands</strong> is a cozy,
              whimsical pixel-art adventure crafted by{" "}
              <span className="underline decoration-[#C49A6C] decoration-2 underline-offset-4">
                Mosslight Studio
              </span>
              , where tiny sprouts hold big magic across vibrant, ever-growing lands.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#545959]">
              Step into peaceful sunlit valleys with a cheerful crew of five companions — Pink,
              Light Blue, Black, Yellow, and Rainbow. Together, you will till fertile garden plots,
              water glowing seedlings under lantern light, befriend forest spirits, and bring color
              and life back to quiet meadows at your own unhurried pace.
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {DOSSIER_ITEMS.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="parchment-card flex items-start gap-3.5 rounded-xl p-4 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#C49A6C]/70 bg-[#F3E5C2] text-[#754C60]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#8C7369]">
                      {label}
                    </dt>
                    <dd className="mt-0.5 text-base font-medium text-[#262E30]">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="wood-frame relative overflow-hidden rounded-2xl bg-[#F3E5C2] p-2.5">
              <OptimizedPicture
                webp={storyArtwork.webp}
                fallback={storyArtwork.png}
                alt={storyArtwork.caption}
                width={storyArtwork.width}
                height={storyArtwork.height}
                loading="lazy"
                className="aspect-video w-full rounded-xl object-cover"
              />
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#C49A6C]/60 bg-[#FAF6EA] px-4 py-3">
                <div>
                  <p className="font-pixel text-xs uppercase tracking-wider text-[#67835C]">
                    Story Premise
                  </p>
                  <p className="text-sm text-[#353738]">{storyArtwork.caption}</p>
                </div>
                <span className="rounded-md bg-[#F3E5C2] px-2.5 py-1 font-pixel text-xs text-[#754C60]">
                  5 Companions
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
