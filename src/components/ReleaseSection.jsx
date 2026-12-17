import { useEffect, useState } from "react";
import { ArrowRight, Calendar, Clock, Monitor, Sparkles, Tag } from "lucide-react";
import { OFFICIAL_INFO } from "../data/gameData";

function computeTimeLeft() {
  const target = new Date(OFFICIAL_INFO.releaseIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

const RELEASE_FACTS = [
  { label: "Release Date", value: OFFICIAL_INFO.releaseDate, icon: Calendar },
  { label: "Release Time", value: OFFICIAL_INFO.releaseTime, icon: Clock },
  { label: "Platforms", value: OFFICIAL_INFO.platforms.join(" & "), icon: Monitor },
  { label: "Price", value: OFFICIAL_INFO.price, icon: Tag },
];

export default function ReleaseSection() {
  const [countdown, setCountdown] = useState(() => computeTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(computeTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Minutes", value: countdown.minutes },
    { label: "Seconds", value: countdown.seconds },
  ];

  return (
    <section
      id="release"
      className="relative overflow-hidden border-b border-[#C49A6C]/45 bg-gradient-to-br from-[#353738] via-[#262E30] to-[#3B4A44] py-20 text-[#FAF6EA] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EEBA77]/60 bg-[#645552]/70 px-3.5 py-1 font-pixel text-xs uppercase tracking-wider text-[#F7EBAA]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Official Launch Schedule</span>
            </div>

            <h2 className="mt-4 font-pixel text-3xl text-[#FAF6EA] sm:text-4xl">
              Coming Free to PC on 24 February 2027
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#DCE0D2] sm:text-lg">
              Mark your calendar for <strong className="font-normal text-[#F7EBAA]">3:30 PM IST</strong>.
              Begin your peaceful journey across sunlit valleys and twilight groves at zero cost on
              Steam and Epic Games Store.
            </p>

            {/* Official 4-Item Release Ledger */}
            <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {RELEASE_FACTS.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-start gap-3.5 rounded-xl border border-[#C49A6C]/45 bg-[#353738]/85 p-4 backdrop-blur-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#A4C263]/50 bg-[#566560]/65 text-[#DFF0BB]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#C1C8B9]">
                      {label}
                    </dt>
                    <dd className="mt-0.5 font-pixel text-base text-[#FAF6EA]">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: Countdown & CTAs */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border-2 border-[#C49A6C]/70 bg-[#FAF6EA] p-6 text-[#262E30] shadow-2xl sm:p-7">
              <p className="font-pixel text-xs uppercase tracking-[0.2em] text-[#67835C]">
                Countdown to Launch
              </p>
              <p className="mt-1 text-sm text-[#545959]">
                24 February 2027 • 3:30 PM IST • {OFFICIAL_INFO.price}
              </p>

              <div className="mt-5 grid grid-cols-4 gap-2.5">
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center rounded-xl border border-[#C49A6C] bg-[#F3E5C2]/70 py-3.5"
                  >
                    <span className="font-pixel text-2xl text-[#262E30] sm:text-3xl">
                      {String(unit.value).padStart(2, "0")}
                    </span>
                    <span className="mt-1 font-pixel text-[10px] uppercase tracking-wider text-[#754C60]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="#prebook"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#44533C] bg-[#78A158] px-5 py-3.5 font-pixel text-sm text-[#FAF6EA] shadow-[0_4px_0_#44533C] transition-all hover:-translate-y-0.5 hover:bg-[#67835C]"
                >
                  <span>Pre-Book Free Copy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="#prebook"
                    className="inline-flex items-center justify-center rounded-xl border border-[#8C7369] bg-[#F3E5C2]/65 px-3 py-2.5 font-pixel text-xs text-[#262E30] transition-colors hover:bg-[#E8CFA6]"
                  >
                    Steam
                  </a>
                  <a
                    href="#prebook"
                    className="inline-flex items-center justify-center rounded-xl border border-[#8C7369] bg-[#F3E5C2]/65 px-3 py-2.5 font-pixel text-xs text-[#262E30] transition-colors hover:bg-[#E8CFA6]"
                  >
                    Epic Games Store
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
