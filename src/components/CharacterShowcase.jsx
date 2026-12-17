import { useEffect, useState } from "react";
import {
  Droplets,
  Footprints,
  Heart,
  Moon,
  Pause,
  Play,
  Sparkles,
  Sprout,
  Sun,
} from "lucide-react";
import { CHARACTERS } from "../data/gameData";

const POSE_OPTIONS = [
  { id: "front", label: "Front View" },
  { id: "side", label: "Side View" },
  { id: "walk", label: "Walking View" },
];

export default function CharacterShowcase() {
  const [selectedId, setSelectedId] = useState(CHARACTERS[0].id);
  const [pose, setPose] = useState("front");
  const [isWalking, setIsWalking] = useState(false);
  const [walkStep, setWalkStep] = useState(0);
  const [walkX, setWalkX] = useState(0);
  const [facingRight, setFacingRight] = useState(true);
  const [isHopping, setIsHopping] = useState(false);
  const [lastAction, setLastAction] = useState("greet");
  const [sproutStage, setSproutStage] = useState(1);
  const [twilightMode, setTwilightMode] = useState(false);
  const [reactionCount, setReactionCount] = useState(0);

  const activeChar = CHARACTERS.find((c) => c.id === selectedId) || CHARACTERS[0];

  // Walk cycle animation across the interactive meadow stage
  useEffect(() => {
    if (!isWalking) {
      return;
    }

    let direction = 1;
    let position = 0;

    const interval = setInterval(() => {
      setWalkStep((prev) => (prev + 1) % 4);
      position += direction * 11;
      if (position >= 82) {
        position = 82;
        direction = -1;
        setFacingRight(false);
      } else if (position <= -82) {
        position = -82;
        direction = 1;
        setFacingRight(true);
      }
      setWalkX(position);
    }, 240);

    return () => clearInterval(interval);
  }, [isWalking]);

  const displayedWalkX = isWalking ? walkX : 0;

  const activePoseKey = isWalking
    ? walkStep % 2 === 0
      ? "walk"
      : "side"
    : pose;

  const triggerHop = (actionKey) => {
    setLastAction(actionKey);
    setReactionCount((c) => c + 1);
    setIsHopping(true);
    setTimeout(() => setIsHopping(false), 560);
  };

  const handleSelectCharacter = (id) => {
    setSelectedId(id);
    setLastAction("greet");
    setIsHopping(true);
    setTimeout(() => setIsHopping(false), 500);
  };

  const handleWaterSprout = () => {
    setIsWalking(false);
    setPose("front");
    setSproutStage((s) => (s >= 3 ? 1 : s + 1));
    triggerHop("water");
  };

  const handleToggleWalk = () => {
    const next = !isWalking;
    setIsWalking(next);
    if (next) {
      setLastAction("walk");
      setFacingRight(true);
    }
  };

  const sproutLabel =
    sproutStage === 1
      ? "Dormant Seed"
      : sproutStage === 2
        ? "Glowing Seedling"
        : "Blooming Meadow Sprout";

  return (
    <section
      id="characters"
      className="relative border-b border-[#C49A6C]/45 bg-[#F3E5C2]/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C49A6C] bg-[#FAF6EA] px-3.5 py-1 font-pixel text-xs uppercase tracking-wider text-[#754C60]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Companion Cast</span>
          </div>
          <h2 className="mt-4 font-pixel text-3xl text-[#262E30] sm:text-4xl">
            Meet the Five Forest Companions
          </h2>
          <p className="mt-3 text-base text-[#545959] sm:text-lg">
            Select any companion to switch poses, trigger a meadow stroll, water the seedling plot,
            or click directly on their sprite to hear their field notes.
          </p>
        </div>

        {/* Character Selector Tabs */}
        <div
          role="tablist"
          aria-label="Select a Sprouts and Lands companion"
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {CHARACTERS.map((char) => {
            const selected = char.id === selectedId;
            return (
              <button
                key={char.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => handleSelectCharacter(char.id)}
                className={`group flex items-center gap-3 rounded-xl border-2 p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67835C] ${
                  selected
                    ? "border-[#67835C] bg-[#FAF6EA] shadow-[0_6px_20px_-6px_rgba(38,46,48,0.22)] -translate-y-0.5"
                    : "border-[#C49A6C]/60 bg-[#FAF6EA]/75 hover:border-[#8C7369] hover:bg-[#FAF6EA]"
                }`}
              >
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#C49A6C]/60"
                  style={{ backgroundColor: char.bgTint }}
                >
                  <img
                    src={char.poses.front}
                    alt={`${char.name} portrait`}
                    width={520}
                    height={520}
                    className="pixelated h-12 w-12 object-contain transition-transform duration-200 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0">
                  <span
                    className="inline-block rounded px-1.5 py-0.5 font-pixel text-[10px] uppercase tracking-wider"
                    style={{ backgroundColor: char.badgeBg, color: char.badgeText }}
                  >
                    {char.colorName}
                  </span>
                  <p className="mt-1 truncate font-pixel text-base text-[#262E30]">{char.name}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage & Character Dossier */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left: Live Interactive Meadow Stage */}
          <div className="lg:col-span-7">
            <div className="wood-frame overflow-hidden rounded-2xl bg-[#FAF6EA]">
              {/* Stage Header Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C49A6C]/50 bg-[#F3E5C2] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full border border-[#353738]/30"
                    style={{ backgroundColor: activeChar.accentHex }}
                    aria-hidden="true"
                  />
                  <span className="font-pixel text-xs uppercase tracking-wider text-[#353738]">
                    Interactive Meadow Stage
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setTwilightMode((t) => !t)}
                  aria-pressed={twilightMode}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#8C7369]/60 bg-[#FAF6EA] px-3 py-1 font-pixel text-[11px] text-[#353738] transition-colors hover:bg-[#E8CFA6]/50"
                >
                  {twilightMode ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-[#D79E61]" aria-hidden="true" />
                      <span>Switch to Daylight</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-[#4A588E]" aria-hidden="true" />
                      <span>Switch to Twilight</span>
                    </>
                  )}
                </button>
              </div>

              {/* Animated Meadow Viewport */}
              <div
                className={`relative flex min-h-[320px] flex-col items-center justify-end overflow-hidden px-6 pb-8 pt-10 transition-colors duration-500 sm:min-h-[350px] ${
                  twilightMode
                    ? "bg-gradient-to-b from-[#33365D] via-[#4A588E] to-[#566560]"
                    : "bg-gradient-to-b from-[#CBE0DE] via-[#DFF0BB]/70 to-[#A4C263]/75"
                }`}
              >
                {/* Ambient sky / stars */}
                {twilightMode ? (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    <span className="animate-firefly absolute left-[16%] top-[18%] h-2 w-2 rounded-full bg-[#F7EBAA]" />
                    <span
                      className="animate-firefly absolute right-[22%] top-[24%] h-2.5 w-2.5 rounded-full bg-[#DFF0BB]"
                      style={{ animationDelay: "1.2s" }}
                    />
                    <span
                      className="animate-firefly absolute left-[72%] top-[44%] h-1.5 w-1.5 rounded-full bg-[#EEBA77]"
                      style={{ animationDelay: "2.4s" }}
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-10 top-6 h-14 w-14 rounded-full bg-[#F7EBAA]/85 shadow-[0_0_32px_rgba(247,235,170,0.9)]"
                  />
                )}

                {/* Reaction Toast Pill */}
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[#C49A6C]/70 bg-[#FAF6EA]/90 px-3 py-1 text-xs text-[#353738] backdrop-blur-sm">
                  <Heart
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      isHopping ? "scale-125 text-[#BD757E]" : "text-[#BD757E]"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-pixel text-[11px]">
                    Care Interactions: {reactionCount}
                  </span>
                </div>

                {/* Clickable Character Sprite */}
                <div className="relative z-10 flex w-full items-end justify-center gap-8">
                  <button
                    type="button"
                    onClick={() => triggerHop("greet")}
                    aria-label={`Interact with ${activeChar.name}`}
                    className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF6EA]"
                    style={{
                      transform: `translateX(${displayedWalkX}px)`,
                      transition: isWalking ? "transform 240ms linear" : "transform 320ms ease-out",
                    }}
                  >
                    {/* Reaction floating icon */}
                    {isHopping && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-6 flex items-center gap-1 rounded-full bg-[#FAF6EA] px-2.5 py-0.5 font-pixel text-[10px] text-[#67835C] shadow"
                      >
                        {lastAction === "water" ? (
                          <Droplets className="h-3 w-3 text-[#658CA1]" />
                        ) : (
                          <Sparkles className="h-3 w-3 text-[#D79E61]" />
                        )}
                        {lastAction === "water" ? "Watered" : "Happy"}
                      </span>
                    )}

                    <img
                      src={activeChar.poses[activePoseKey]}
                      alt={`${activeChar.name} in ${activePoseKey} pose`}
                      width={520}
                      height={520}
                      className={`pixelated h-44 w-44 object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.28)] transition-transform sm:h-52 sm:w-52 ${
                        isHopping ? "animate-hop-joy" : "group-hover:-translate-y-1"
                      }`}
                      style={{
                        transform: facingRight ? "scaleX(1)" : "scaleX(-1)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="mt-1 h-3 w-28 rounded-full bg-[#262E30]/30 blur-[2px]"
                    />
                  </button>

                  {/* Interactive Sprout Planter */}
                  <div className="hidden flex-col items-center sm:flex">
                    <div className="flex h-20 w-24 flex-col items-center justify-end rounded-t-xl border-2 border-b-0 border-[#7B6762] bg-[#FAF6EA]/90 p-2 shadow-sm">
                      <Sprout
                        className={`transition-all duration-500 ${
                          sproutStage === 1
                            ? "h-6 w-6 text-[#8C7369]"
                            : sproutStage === 2
                              ? "h-9 w-9 text-[#78A158]"
                              : "h-12 w-12 text-[#67835C] drop-shadow-[0_0_8px_rgba(164,194,99,0.8)]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="rounded-md border-2 border-[#7B6762] bg-[#AA7959] px-2.5 py-1 font-pixel text-[10px] text-[#FAF6EA]">
                      {sproutLabel}
                    </div>
                  </div>
                </div>

                {/* Meadow Ground Strip */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-10 border-t-4 border-[#67835C] bg-[#78A158]/85"
                />
              </div>

              {/* Dialogue Speech Bar */}
              <div className="border-t border-[#C49A6C]/50 bg-[#FAF6EA] px-5 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-pixel text-xs uppercase tracking-wider text-[#67835C]">
                    {activeChar.name} says:
                  </span>
                  <span className="text-xs text-[#8C7369]">Click sprite or use controls below</span>
                </div>
                <p className="mt-1.5 text-base italic text-[#262E30]">
                  &ldquo;{activeChar.quotes[lastAction]}&rdquo;
                </p>

                {/* Pose & Action Controls */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#C49A6C]/35 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {POSE_OPTIONS.map((option) => {
                      const active = !isWalking && pose === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            setIsWalking(false);
                            setFacingRight(true);
                            setPose(option.id);
                          }}
                          aria-pressed={active}
                          className={`rounded-lg border px-3 py-1.5 font-pixel text-xs transition-colors ${
                            active
                              ? "border-[#566560] bg-[#78A158] text-[#FAF6EA]"
                              : "border-[#C49A6C] bg-[#F3E5C2]/60 text-[#353738] hover:bg-[#F3E5C2]"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleToggleWalk}
                      aria-pressed={isWalking}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 font-pixel text-xs transition-colors ${
                        isWalking
                          ? "border-[#754C60] bg-[#BD757E] text-[#FAF6EA]"
                          : "border-[#8C7369] bg-[#FAF6EA] text-[#262E30] hover:bg-[#F3E5C2]"
                      }`}
                    >
                      {isWalking ? (
                        <>
                          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pause Walk</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Walk Meadow</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleWaterSprout}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#4A588E] bg-[#7BA6B4] px-3.5 py-1.5 font-pixel text-xs text-[#FAF6EA] transition-colors hover:bg-[#658CA1]"
                    >
                      <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Water Sprout</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Character Bio & All 3 Pose Sheet Strip */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="parchment-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className="inline-block rounded-md px-2.5 py-1 font-pixel text-xs uppercase tracking-wider"
                    style={{
                      backgroundColor: activeChar.badgeBg,
                      color: activeChar.badgeText,
                    }}
                  >
                    {activeChar.colorName} Companion
                  </span>
                  <h3 className="mt-2.5 font-pixel text-3xl text-[#262E30]">{activeChar.name}</h3>
                  <p className="text-base italic text-[#67835C]">{activeChar.title}</p>
                </div>
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-[#C49A6C]"
                  style={{ backgroundColor: activeChar.bgTint }}
                >
                  <img
                    src={activeChar.poses.front}
                    alt=""
                    aria-hidden="true"
                    width={520}
                    height={520}
                    className="pixelated h-14 w-14 object-contain"
                  />
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#353738]">
                {activeChar.description}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#C49A6C]/45 pt-5 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F3E5C2]/55 p-3.5">
                  <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#8C7369]">
                    Specialty
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#262E30]">
                    {activeChar.specialty}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#F3E5C2]/55 p-3.5">
                  <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#8C7369]">
                    Favorite Flora
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#262E30]">
                    {activeChar.favoritePlant}
                  </dd>
                </div>
              </dl>
            </div>

            {/* 3-Pose Reference Strip */}
            <div className="parchment-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <h4 className="font-pixel text-xs uppercase tracking-wider text-[#754C60]">
                  Official Character Poses
                </h4>
                <span className="inline-flex items-center gap-1 text-xs text-[#67835C]">
                  <Footprints className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Click any pose to preview</span>
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {POSE_OPTIONS.map((option) => {
                  const selected = !isWalking && pose === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setIsWalking(false);
                        setFacingRight(true);
                        setPose(option.id);
                      }}
                      className={`flex flex-col items-center rounded-xl border-2 p-3 transition-all ${
                        selected
                          ? "border-[#67835C] bg-[#DFF0BB]/35"
                          : "border-[#C49A6C]/50 bg-[#F3E5C2]/35 hover:border-[#8C7369]"
                      }`}
                    >
                      <img
                        src={activeChar.poses[option.id]}
                        alt={`${activeChar.name} ${option.label}`}
                        width={520}
                        height={520}
                        className="pixelated h-20 w-20 object-contain"
                      />
                      <span className="mt-2 font-pixel text-[11px] text-[#353738]">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
