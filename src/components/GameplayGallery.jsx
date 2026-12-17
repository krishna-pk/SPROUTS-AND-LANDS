import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Smartphone, X } from "lucide-react";
import { GAMEPLAY_SHOTS } from "../data/gameData";
import OptimizedPicture from "./OptimizedPicture";

export default function GameplayGallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  const openLightbox = (index) => {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setActiveIndex(null);
  };

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + GAMEPLAY_SHOTS.length) % GAMEPLAY_SHOTS.length,
    );
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % GAMEPLAY_SHOTS.length));
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setActiveIndex(null);
    };

    const handleKeyDown = (e) => {
      if (!dialog.open) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      }
    };

    dialog.addEventListener("close", handleClose);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      dialog.removeEventListener("close", handleClose);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Progressive enhancement fallback for light-dismiss when closedby="any" is unsupported
  const isOutsideDialog = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    );
  };

  const activeShot = activeIndex !== null ? GAMEPLAY_SHOTS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="border-b border-[#C49A6C]/45 bg-[#F3E5C2]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C49A6C] bg-[#FAF6EA] px-3.5 py-1 font-pixel text-xs uppercase tracking-wider text-[#754C60]">
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Gameplay Preview</span>
          </div>
          <h2 className="mt-4 font-pixel text-3xl text-[#262E30] sm:text-4xl">
            Inside Sprouts and Lands
          </h2>
          <p className="mt-3 text-base text-[#545959] sm:text-lg">
            Inspect four live gameplay moments — from planting Sun Sprouts to unlocking your own
            Sprout Nursery. Click any frame to open the full interactive gallery lightbox.
          </p>
        </div>

        {/* 4 Mobile Gameplay Screenshots */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GAMEPLAY_SHOTS.map((shot, index) => (
            <article
              key={shot.id}
              className="group parchment-card flex flex-col overflow-hidden rounded-2xl p-3.5 transition-all duration-300 hover:-translate-y-1.5"
            >
              <button
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={`Inspect gameplay screenshot: ${shot.title}`}
                className="relative overflow-hidden rounded-xl border-2 border-[#7B6762] bg-[#262E30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67835C]"
              >
                <OptimizedPicture
                  webp={shot.webp}
                  fallback={shot.png}
                  alt={shot.title}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  className="aspect-[9/16] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#262E30]/65 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7EBAA]/60 bg-[#262E30]/90 px-2.5 py-1 font-pixel text-[11px] text-[#FAF6EA]">
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Expand</span>
                  </span>
                </div>
              </button>

              <div className="mt-4 flex flex-1 flex-col px-1">
                <span className="font-pixel text-[11px] uppercase tracking-wider text-[#67835C]">
                  0{index + 1} • {shot.subtitle}
                </span>
                <h3 className="mt-1 font-pixel text-lg text-[#262E30]">{shot.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#545959]">
                  {shot.description}
                </p>
                <button
                  type="button"
                  onClick={() => openLightbox(index)}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg border border-[#C49A6C] bg-[#F3E5C2]/70 px-3 py-2 font-pixel text-xs text-[#353738] transition-colors hover:border-[#67835C] hover:bg-[#DFF0BB]/60"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Screenshot</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native Top-Layer Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        onPointerDown={(e) => {
          if (!("closedBy" in HTMLDialogElement.prototype) && dialogRef.current) {
            pressedOutsideRef.current = isOutsideDialog(e, dialogRef.current);
          }
        }}
        onPointerUp={(e) => {
          if (
            !("closedBy" in HTMLDialogElement.prototype) &&
            dialogRef.current &&
            pressedOutsideRef.current &&
            isOutsideDialog(e, dialogRef.current)
          ) {
            closeLightbox();
          }
        }}
        className="m-auto w-[min(94vw,960px)] max-h-[92vh] overflow-y-auto rounded-2xl border-2 border-[#C49A6C] bg-[#FAF6EA] p-0 text-[#262E30] shadow-2xl"
      >
        {activeShot && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between border-b border-[#C49A6C]/50 bg-[#F3E5C2] px-5 py-3.5">
              <div>
                <p className="font-pixel text-[11px] uppercase tracking-wider text-[#67835C]">
                  Screenshot 0{activeIndex + 1} of 0{GAMEPLAY_SHOTS.length}
                </p>
                <h1 id="lightbox-title" className="font-pixel text-lg text-[#262E30] sm:text-xl">
                  {activeShot.title}
                </h1>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gameplay preview"
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#8C7369] bg-[#FAF6EA] text-[#262E30] transition-colors hover:bg-[#E8CFA6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid items-center gap-6 p-5 sm:p-7 md:grid-cols-12">
              <div className="flex items-center justify-center gap-3 md:col-span-6">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous gameplay screenshot"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C49A6C] bg-[#F3E5C2] text-[#262E30] transition-colors hover:bg-[#E8CFA6]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="max-w-[270px] overflow-hidden rounded-2xl border-4 border-[#645552] bg-[#262E30] shadow-lg sm:max-w-[300px]">
                  <OptimizedPicture
                    webp={activeShot.webp}
                    fallback={activeShot.png}
                    alt={activeShot.title}
                    width={activeShot.width}
                    height={activeShot.height}
                    loading="eager"
                    className="aspect-[9/16] w-full object-contain"
                  />
                </div>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next gameplay screenshot"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C49A6C] bg-[#F3E5C2] text-[#262E30] transition-colors hover:bg-[#E8CFA6]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="md:col-span-6">
                <span className="inline-block rounded-md bg-[#DFF0BB] px-2.5 py-1 font-pixel text-xs text-[#566560]">
                  {activeShot.subtitle}
                </span>
                <p className="mt-4 text-base leading-relaxed text-[#353738]">
                  {activeShot.description}
                </p>

                <div className="mt-6">
                  <p className="font-pixel text-xs uppercase tracking-wider text-[#8C7369]">
                    Featured Mechanics
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {activeShot.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 rounded-lg border border-[#C49A6C]/45 bg-[#F3E5C2]/45 px-3.5 py-2 text-sm text-[#262E30]"
                      >
                        <span className="h-2 w-2 rounded-full bg-[#78A158]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#C49A6C]/40 pt-4">
                  <p className="mb-2.5 font-pixel text-[11px] uppercase tracking-wider text-[#8C7369]">
                    Jump to Screenshot
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {GAMEPLAY_SHOTS.map((thumb, idx) => (
                      <button
                        key={thumb.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View screenshot ${idx + 1}: ${thumb.title}`}
                        className={`overflow-hidden rounded-lg border-2 transition-all ${
                          idx === activeIndex
                            ? "border-[#67835C] ring-2 ring-[#A4C263]/50"
                            : "border-[#C49A6C]/50 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <OptimizedPicture
                          webp={thumb.webp}
                          fallback={thumb.png}
                          alt={thumb.title}
                          width={thumb.width}
                          height={thumb.height}
                          loading="lazy"
                          className="aspect-[9/16] w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
