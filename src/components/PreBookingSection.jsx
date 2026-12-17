import { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Monitor,
  Search,
  Sparkles,
  Sprout,
  Ticket,
} from "lucide-react";
import { OFFICIAL_INFO } from "../data/gameData";

const STORAGE_KEY = "sprouts_and_lands_bookings_v1";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function loadBookings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveBookings(records) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return true;
  } catch {
    return false;
  }
}

function generateUniqueBookingId(existingRecords) {
  const existingIds = new Set(existingRecords.map((r) => r.bookingId));
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  for (let attempt = 0; attempt < 25; attempt += 1) {
    let suffix = "";
    if (window.crypto && window.crypto.getRandomValues) {
      const bytes = new Uint8Array(6);
      window.crypto.getRandomValues(bytes);
      for (let i = 0; i < bytes.length; i += 1) {
        suffix += alphabet[bytes[i] % alphabet.length];
      }
    } else {
      for (let i = 0; i < 6; i += 1) {
        suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
    const candidate = `SAL-2027-${suffix}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  return `SAL-2027-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

function validateFields({ fullName, email, platform, confirmed }) {
  const errors = {};
  const trimmedName = fullName.trim();
  const trimmedEmail = email.trim();

  if (!trimmedName) {
    errors.fullName = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Enter an email address in the format you@example.com.";
  }

  if (!platform || !["Steam", "Epic Games Store"].includes(platform)) {
    errors.platform = "Please select Steam or Epic Games Store.";
  }

  if (!confirmed) {
    errors.confirmed = "Please confirm your free pre-booking registration.";
  }

  return errors;
}

export default function PreBookingSection() {
  const [activeTab, setActiveTab] = useState("register"); // 'register' | 'lookup'
  const [bookings, setBookings] = useState(() => loadBookings());

  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState("Steam");
  const [confirmed, setConfirmed] = useState(false);

  // Deferred validation state
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    platform: false,
    confirmed: false,
  });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [latestConfirmation, setLatestConfirmation] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  // Lookup state
  const [lookupInput, setLookupInput] = useState("");
  const [lookupResult, setLookupResult] = useState(null);
  const [lookupSearched, setLookupSearched] = useState(false);

  // Bookings are initialized lazily from localStorage on mount

  const allErrors = validateFields({ fullName, email, platform, confirmed });
  const visibleErrors = {
    fullName: (touched.fullName || submitAttempted) && allErrors.fullName,
    email: (touched.email || submitAttempted) && allErrors.email,
    platform: (touched.platform || submitAttempted) && allErrors.platform,
    confirmed: (touched.confirmed || submitAttempted) && allErrors.confirmed,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({ fullName: true, email: true, platform: true, confirmed: true });

    if (Object.keys(allErrors).length > 0) {
      return;
    }

    const currentRecords = loadBookings();
    const bookingId = generateUniqueBookingId(currentRecords);
    const newRecord = {
      bookingId,
      fullName: fullName.trim(),
      email: email.trim(),
      platform,
      price: OFFICIAL_INFO.price,
      releaseDate: `${OFFICIAL_INFO.releaseDate} at ${OFFICIAL_INFO.releaseTime}`,
      createdAt: new Date().toISOString(),
    };

    const updated = [newRecord, ...currentRecords];
    saveBookings(updated);
    setBookings(updated);
    setLatestConfirmation(newRecord);

    // Reset form for future registrations
    setFullName("");
    setEmail("");
    setPlatform("Steam");
    setConfirmed(false);
    setTouched({ fullName: false, email: false, platform: false, confirmed: false });
    setSubmitAttempted(false);
  };

  const handleCopyId = async (idToCopy) => {
    try {
      await navigator.clipboard.writeText(idToCopy);
      setCopiedId(idToCopy);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const handleLookupSubmit = (e) => {
    e.preventDefault();
    const query = lookupInput.trim().toUpperCase();
    setLookupSearched(true);
    if (!query) {
      setLookupResult(null);
      return;
    }
    const freshRecords = loadBookings();
    setBookings(freshRecords);
    const found = freshRecords.find((item) => item.bookingId.toUpperCase() === query) || null;
    setLookupResult(found);
  };

  const handleQuickInspect = (record) => {
    setActiveTab("lookup");
    setLookupInput(record.bookingId);
    setLookupResult(record);
    setLookupSearched(true);
  };

  return (
    <section
      id="prebook"
      className="border-b border-[#C49A6C]/45 bg-[#FAF6EA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#A4C263] bg-[#DFF0BB]/65 px-3.5 py-1 font-pixel text-xs uppercase tracking-wider text-[#566560]">
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Free Release Registration</span>
          </div>
          <h2 className="mt-4 font-pixel text-3xl text-[#262E30] sm:text-4xl">
            Pre-Book Your Free Copy
          </h2>
          <p className="mt-3 text-base text-[#545959] sm:text-lg">
            Reserve your spot for launch day on{" "}
            <strong className="font-normal text-[#262E30]">24 February 2027 at 3:30 PM IST</strong>.
            Sprouts and Lands is completely free — no payment or card details required.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Pre-booking options"
            className="inline-flex rounded-xl border-2 border-[#C49A6C] bg-[#F3E5C2] p-1"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === "register"}
              onClick={() => setActiveTab("register")}
              className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 font-pixel text-xs transition-colors sm:text-sm ${
                activeTab === "register"
                  ? "bg-[#78A158] text-[#FAF6EA] shadow-sm"
                  : "text-[#353738] hover:bg-[#E8CFA6]/60"
              }`}
            >
              <Sprout className="h-4 w-4" aria-hidden="true" />
              <span>Pre-Book Now</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === "lookup"}
              onClick={() => setActiveTab("lookup")}
              className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 font-pixel text-xs transition-colors sm:text-sm ${
                activeTab === "lookup"
                  ? "bg-[#4A588E] text-[#FAF6EA] shadow-sm"
                  : "text-[#353738] hover:bg-[#E8CFA6]/60"
              }`}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Retrieve Booking ID</span>
              {bookings.length > 0 && (
                <span className="rounded-full bg-[#FAF6EA]/25 px-2 py-0.5 text-[10px]">
                  {bookings.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Main Wooden-Framed Card */}
        <div className="wood-frame mt-8 overflow-hidden rounded-2xl bg-[#FAF6EA]">
          {activeTab === "register" ? (
            latestConfirmation ? (
              /* Confirmation Screen */
              <div className="p-6 sm:p-10">
                <div className="mx-auto max-w-2xl text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#78A158] bg-[#DFF0BB] text-[#566560]">
                    <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                  </div>

                  <p className="mt-4 font-pixel text-xs uppercase tracking-[0.2em] text-[#67835C]">
                    Pre-Booking Confirmed
                  </p>
                  <h3 className="mt-1 font-pixel text-2xl text-[#262E30] sm:text-3xl">
                    Your Sprout Pass Is Reserved
                  </h3>
                  <p className="mt-2 text-base text-[#545959]">
                    Save your unique reference ID below. You can retrieve this reservation anytime
                    on this device and browser.
                  </p>

                  {/* Highlighted Booking Reference ID */}
                  <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-xl border-2 border-dashed border-[#67835C] bg-[#F3E5C2]/65 px-5 py-4 sm:flex-row">
                    <div className="text-left">
                      <span className="block font-pixel text-[11px] uppercase tracking-wider text-[#8C7369]">
                        Booking Reference ID
                      </span>
                      <span className="font-pixel text-2xl tracking-wider text-[#262E30]">
                        {latestConfirmation.bookingId}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyId(latestConfirmation.bookingId)}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#566560] bg-[#FAF6EA] px-4 py-2 font-pixel text-xs text-[#262E30] transition-colors hover:bg-[#DFF0BB]/60"
                    >
                      {copiedId === latestConfirmation.bookingId ? (
                        <>
                          <Check className="h-4 w-4 text-[#67835C]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy ID</span>
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
                    <div className="rounded-xl border border-[#C49A6C]/50 bg-[#F3E5C2]/35 p-4">
                      <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#8C7369]">
                        Full Name
                      </dt>
                      <dd className="mt-1 text-base text-[#262E30]">
                        {latestConfirmation.fullName}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[#C49A6C]/50 bg-[#F3E5C2]/35 p-4">
                      <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#8C7369]">
                        Email Address
                      </dt>
                      <dd className="mt-1 break-all text-base text-[#262E30]">
                        {latestConfirmation.email}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[#C49A6C]/50 bg-[#F3E5C2]/35 p-4">
                      <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#8C7369]">
                        Preferred Platform
                      </dt>
                      <dd className="mt-1 text-base text-[#262E30]">
                        {latestConfirmation.platform}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-[#C49A6C]/50 bg-[#F3E5C2]/35 p-4">
                      <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#8C7369]">
                        Edition & Price
                      </dt>
                      <dd className="mt-1 text-base text-[#67835C]">
                        Standard Release — {latestConfirmation.price}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleQuickInspect(latestConfirmation)}
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-[#4A588E] bg-[#4A588E] px-5 py-3 font-pixel text-xs text-[#FAF6EA] transition-colors hover:bg-[#504086]"
                    >
                      <Search className="h-4 w-4" aria-hidden="true" />
                      <span>Verify via Lookup</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setLatestConfirmation(null)}
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-[#8C7369] bg-[#F3E5C2] px-5 py-3 font-pixel text-xs text-[#262E30] transition-colors hover:bg-[#E8CFA6]"
                    >
                      <span>Register Another Friend</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Pre-booking Form */
              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-10">
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="prebook-name"
                      className="block font-pixel text-xs uppercase tracking-wider text-[#353738]"
                    >
                      Full Name <span className="text-[#A35B70]">*</span>
                    </label>
                    <span id="name-hint" className="mt-1 block text-xs text-[#6B7470]">
                      Enter your name for your companion reservation pass.
                    </span>
                    <input
                      id="prebook-name"
                      name="fullName"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="e.g. Maya Evergreen"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
                      aria-invalid={visibleErrors.fullName ? "true" : "false"}
                      aria-describedby={
                        visibleErrors.fullName ? "name-hint name-error" : "name-hint"
                      }
                      className={`field-input mt-2 w-full rounded-xl border-2 bg-[#FFFDF8] px-4 py-3 text-base text-[#262E30] placeholder:text-[#9DA89A] focus:outline-none focus:ring-2 focus:ring-[#78A158]/40 ${
                        visibleErrors.fullName
                          ? "user-invalid-fallback border-[#A35B70]"
                          : "border-[#C49A6C]"
                      }`}
                    />
                    {visibleErrors.fullName && (
                      <p
                        id="name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-sm text-[#A35B70]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{visibleErrors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="prebook-email"
                      className="block font-pixel text-xs uppercase tracking-wider text-[#353738]"
                    >
                      Email Address <span className="text-[#A35B70]">*</span>
                    </label>
                    <span id="email-hint" className="mt-1 block text-xs text-[#6B7470]">
                      Format: you@example.com
                    </span>
                    <input
                      id="prebook-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      aria-invalid={visibleErrors.email ? "true" : "false"}
                      aria-describedby={
                        visibleErrors.email ? "email-hint email-error" : "email-hint"
                      }
                      className={`field-input mt-2 w-full rounded-xl border-2 bg-[#FFFDF8] px-4 py-3 text-base text-[#262E30] placeholder:text-[#9DA89A] focus:outline-none focus:ring-2 focus:ring-[#78A158]/40 ${
                        visibleErrors.email
                          ? "user-invalid-fallback border-[#A35B70]"
                          : "border-[#C49A6C]"
                      }`}
                    />
                    {visibleErrors.email && (
                      <p
                        id="email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-sm text-[#A35B70]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{visibleErrors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Preferred Platform */}
                <fieldset className="mt-6">
                  <legend className="font-pixel text-xs uppercase tracking-wider text-[#353738]">
                    Preferred Platform <span className="text-[#A35B70]">*</span>
                  </legend>
                  <div className="mt-2.5 grid gap-4 sm:grid-cols-2">
                    {OFFICIAL_INFO.platforms.map((plat) => {
                      const active = platform === plat;
                      return (
                        <label
                          key={plat}
                          className={`flex cursor-pointer items-center justify-between rounded-xl border-2 p-4 transition-all ${
                            active
                              ? "border-[#67835C] bg-[#DFF0BB]/45 shadow-sm"
                              : "border-[#C49A6C]/70 bg-[#F3E5C2]/30 hover:border-[#8C7369]"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="platform"
                              value={plat}
                              checked={active}
                              onChange={(e) => {
                                setPlatform(e.target.value);
                                setTouched((t) => ({ ...t, platform: true }));
                              }}
                              className="h-4 w-4 accent-[#67835C]"
                            />
                            <div>
                              <span className="block font-pixel text-sm text-[#262E30]">{plat}</span>
                              <span className="text-xs text-[#6B7470]">
                                Free Digital Release • 24 Feb 2027
                              </span>
                            </div>
                          </div>
                          <Monitor className="h-5 w-5 text-[#67835C]" aria-hidden="true" />
                        </label>
                      );
                    })}
                  </div>
                  {visibleErrors.platform && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#A35B70]">
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{visibleErrors.platform}</span>
                    </p>
                  )}
                </fieldset>

                {/* Confirmation Checkbox */}
                <div className="mt-6 rounded-xl border border-[#C49A6C]/60 bg-[#F3E5C2]/40 p-4">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      id="prebook-confirm"
                      type="checkbox"
                      checked={confirmed}
                      onChange={(e) => {
                        setConfirmed(e.target.checked);
                        setTouched((t) => ({ ...t, confirmed: true }));
                      }}
                      aria-invalid={visibleErrors.confirmed ? "true" : "false"}
                      aria-describedby={visibleErrors.confirmed ? "confirm-error" : undefined}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#67835C]"
                    />
                    <span className="text-sm leading-relaxed text-[#353738]">
                      I confirm my free pre-booking registration for{" "}
                      <strong>Sprouts and Lands</strong> (releasing 24 February 2027 at 3:30 PM
                      IST). I understand this is a simulated frontend reservation stored locally in
                      my browser.
                    </span>
                  </label>
                  {visibleErrors.confirmed && (
                    <p
                      id="confirm-error"
                      className="mt-2 flex items-center gap-1.5 text-sm text-[#A35B70]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{visibleErrors.confirmed}</span>
                    </p>
                  )}
                </div>

                <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-[#C49A6C]/45 pt-6 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2 text-sm text-[#545959]">
                    <Sparkles className="h-4 w-4 text-[#67835C]" aria-hidden="true" />
                    <span>Instant Booking ID • Saved locally in your browser</span>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#44533C] bg-[#78A158] px-7 py-3.5 font-pixel text-sm tracking-wide text-[#FAF6EA] shadow-[0_4px_0_#44533C] transition-all hover:-translate-y-0.5 hover:bg-[#67835C] active:translate-y-0 sm:w-auto"
                  >
                    <Sprout className="h-4 w-4" aria-hidden="true" />
                    <span>Confirm Free Pre-Booking</span>
                  </button>
                </div>
              </form>
            )
          ) : (
            /* Booking Lookup Panel */
            <div className="p-6 sm:p-10">
              <div className="mx-auto max-w-2xl">
                <h3 className="font-pixel text-xl text-[#262E30] sm:text-2xl">
                  Retrieve Existing Pre-Booking
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#545959]">
                  Enter your generated Booking Reference ID (for example{" "}
                  <code className="rounded bg-[#F3E5C2] px-1.5 py-0.5 font-pixel text-xs text-[#262E30]">
                    SAL-2027-XXXXXX
                  </code>
                  ) to inspect your saved registration. Records are stored in this browser&apos;s
                  local storage.
                </p>

                <form onSubmit={handleLookupSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="lookup-booking-id" className="sr-only">
                    Booking Reference ID
                  </label>
                  <input
                    id="lookup-booking-id"
                    type="text"
                    placeholder="Enter Booking ID (e.g. SAL-2027-AB12CD)"
                    value={lookupInput}
                    onChange={(e) => setLookupInput(e.target.value)}
                    className="flex-1 rounded-xl border-2 border-[#C49A6C] bg-[#FFFDF8] px-4 py-3 font-pixel text-sm uppercase tracking-wider text-[#262E30] placeholder:font-serif placeholder:normal-case placeholder:tracking-normal placeholder:text-[#9DA89A] focus:border-[#4A588E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#353738] bg-[#4A588E] px-6 py-3 font-pixel text-xs text-[#FAF6EA] transition-colors hover:bg-[#504086]"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                    <span>Find Booking</span>
                  </button>
                </form>

                {/* Lookup Result */}
                {lookupSearched && (
                  <div className="mt-6">
                    {lookupResult ? (
                      <div className="rounded-2xl border-2 border-[#78A158] bg-[#DFF0BB]/35 p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#67835C]/30 pb-3">
                          <div className="flex items-center gap-2">
                            <CheckCircle2
                              className="h-5 w-5 text-[#566560]"
                              aria-hidden="true"
                            />
                            <span className="font-pixel text-sm text-[#262E30]">
                              Booking Found: {lookupResult.bookingId}
                            </span>
                          </div>
                          <span className="rounded-full bg-[#78A158] px-3 py-0.5 font-pixel text-[11px] text-[#FAF6EA]">
                            Confirmed
                          </span>
                        </div>

                        <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#67835C]">
                              Full Name
                            </dt>
                            <dd className="text-base text-[#262E30]">{lookupResult.fullName}</dd>
                          </div>
                          <div>
                            <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#67835C]">
                              Email Address
                            </dt>
                            <dd className="break-all text-base text-[#262E30]">
                              {lookupResult.email}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#67835C]">
                              Platform
                            </dt>
                            <dd className="text-base text-[#262E30]">{lookupResult.platform}</dd>
                          </div>
                          <div>
                            <dt className="font-pixel text-[11px] uppercase tracking-wider text-[#67835C]">
                              Price & Release
                            </dt>
                            <dd className="text-base text-[#262E30]">
                              {lookupResult.price} • {lookupResult.releaseDate}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    ) : (
                      <div className="flex items-start gap-3 rounded-xl border-2 border-[#BD757E] bg-[#FDF2F4] p-4 text-sm text-[#713970]">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <div>
                          <p className="font-pixel text-xs uppercase tracking-wider">
                            No Matching Record Found
                          </p>
                          <p className="mt-1">
                            We could not find a booking matching{" "}
                            <strong>{lookupInput.trim() || "that ID"}</strong> in this browser&apos;s
                            local storage. Double-check the reference ID or make sure you are using
                            the same browser and device where the booking was created.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Saved Bookings in this browser */}
                {bookings.length > 0 && (
                  <div className="mt-8 border-t border-[#C49A6C]/45 pt-5">
                    <p className="font-pixel text-xs uppercase tracking-wider text-[#8C7369]">
                      Saved Bookings on This Browser ({bookings.length})
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {bookings.map((rec) => (
                        <button
                          key={rec.bookingId}
                          type="button"
                          onClick={() => handleQuickInspect(rec)}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#C49A6C] bg-[#F3E5C2]/65 px-3 py-1.5 font-pixel text-xs text-[#262E30] transition-colors hover:border-[#67835C] hover:bg-[#DFF0BB]/60"
                        >
                          <Ticket className="h-3.5 w-3.5 text-[#67835C]" aria-hidden="true" />
                          <span>{rec.bookingId}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
