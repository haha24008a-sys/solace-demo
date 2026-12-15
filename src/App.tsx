import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

const base = import.meta.env.BASE_URL; // "/" locally, "/solace-demo/" on GitHub Pages

// PLACEHOLDER: salon's WhatsApp number (country code + number, digits only). Swap in the real one before going live.
const WHATSAPP = "6500000000";

type Service = { name: string; note: string; time: string; price: string };

// Sample menu: names, durations and SGD prices are placeholders until the salon confirms its own list.
const menu: { id: string; label: string; items: Service[] }[] = [
  {
    id: "cut",
    label: "Cut & Style",
    items: [
      { name: "The Signature Cut", note: "Consult, wash, precision cut, finish", time: "75 min", price: "88" },
      { name: "Men's Cut", note: "Scissor or clipper, wash and style", time: "45 min", price: "48" },
      { name: "Wash & Blow-dry", note: "Smooth, bouncy or textured finish", time: "45 min", price: "45" },
      { name: "Fringe Refresh", note: "Quick tidy between cuts", time: "15 min", price: "20" },
      { name: "Kids' Cut", note: "Under 12", time: "30 min", price: "35" },
    ],
  },
  {
    id: "colour",
    label: "Colour",
    items: [
      { name: "Root Touch-up", note: "Regrowth up to 3 cm", time: "90 min", price: "110" },
      { name: "Full Colour", note: "Single tone, root to tip", time: "2 hr", price: "150" },
      { name: "Partial Highlights", note: "Foils through the top and parting", time: "2.5 hr", price: "180" },
      { name: "Hand-painted Balayage", note: "Soft, lived-in dimension", time: "3.5 hr", price: "280" },
      { name: "Gloss Toner", note: "Refresh tone and shine", time: "30 min", price: "70" },
    ],
  },
  {
    id: "care",
    label: "Treatments",
    items: [
      { name: "Liquid Mirror Gloss", note: "Signature high-shine ritual + style", time: "60 min", price: "95" },
      { name: "Scalp Detox Ritual", note: "Exfoliate, massage, rebalance", time: "45 min", price: "80" },
      { name: "Bond Repair", note: "For coloured or heat-stressed hair", time: "45 min", price: "120" },
      { name: "Keratin Smoothing", note: "Frizz control for up to 3 months", time: "3 hr", price: "280" },
    ],
  },
  {
    id: "occasion",
    label: "Occasion",
    items: [
      { name: "Event Styling", note: "Waves, sleek or volume", time: "60 min", price: "85" },
      { name: "Editorial Updo", note: "Sculpted, pinned, camera-ready", time: "75 min", price: "95" },
      { name: "Bridal Hair", note: "Trial session + wedding day", time: "By consult", price: "380" },
    ],
  },
];

const sections = [
  { id: "top", label: "Home" },
  { id: "about", label: "Story" },
  { id: "services", label: "Menu" },
  { id: "gloss", label: "Gloss" },
  { id: "visit", label: "Visit" },
];

const times = ["Morning (10am–12pm)", "Afternoon (12–4pm)", "Evening (4–7pm)", "Any time"];

/** Singapore mobile: 8 digits starting with 8 or 9, optional +65 and spaces. Returns the 8 digits or null. */
export function sgMobile(input: string): string | null {
  const digits = input.replace(/[\s-]/g, "").replace(/^\+?65(?=\d{8}$)/, "");
  return /^[89]\d{7}$/.test(digits) ? digits : null;
}
if (import.meta.env.DEV) {
  console.assert(sgMobile("9123 4567") === "91234567", "sgMobile spaced");
  console.assert(sgMobile("+65 8123-4567") === "81234567", "sgMobile +65");
  console.assert(sgMobile("6123 4567") === null && sgMobile("912345") === null, "sgMobile rejects");
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" className={diagonal ? "size-4 -rotate-45" : "size-4"} fill="none" viewBox="0 0 18 18">
      <path d="M2 9h13M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.3Z" />
    </svg>
  );
}

/** Marks a business detail the salon still has to confirm. */
function Ph({ children }: { children: ReactNode }) {
  return (
    <span className="ph" title="Placeholder: to confirm with the salon">
      {children}
    </span>
  );
}

function Letters({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      {[...text].map((ch, i) => (
        <span aria-hidden="true" className="ch" key={i} style={{ animationDelay: `${start + i * 55}ms` }}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </>
  );
}

const allServices = menu.flatMap((group) => group.items.map((item) => item.name));

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [booking, setBooking] = useState<string | null>(null); // preselected service, or "" for none
  const [tab, setTab] = useState(menu[0].id);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const openBooking = (service = "") => {
    setMenuOpen(false);
    setBooking(service);
  };

  const group = menu.find((g) => g.id === tab)!;
  const light = scrolled || menuOpen;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          light ? "border-b border-[#171311]/10 bg-[#f2eee7]/92 text-[#171311] backdrop-blur-md" : "border-b border-white/20 text-[#f7f2ea]"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1500px] items-center justify-between px-5 md:h-[78px] md:px-10 lg:px-14">
          <a className="font-display text-[27px] tracking-[-0.05em]" href="#top" onClick={() => setMenuOpen(false)}>
            SOLACE
          </a>
          <nav aria-label="Main" className="hidden items-center gap-9 text-[11px] font-medium uppercase tracking-[0.18em] md:flex">
            <a className="nav-link" href="#about">Our Story</a>
            <a className="nav-link" href="#services">Menu</a>
            <a className="nav-link" href="#visit">Visit</a>
          </nav>
          <button
            className="hidden min-h-11 items-center gap-3 border-b border-current/60 text-[11px] font-semibold uppercase tracking-[0.18em] transition-opacity hover:opacity-60 md:flex"
            onClick={() => openBooking()}
          >
            Book a chair <Arrow diagonal />
          </button>
          <button
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex size-11 flex-col items-end justify-center gap-1.5 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`h-px w-6 bg-current transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px bg-current transition-all ${menuOpen ? "w-6 -translate-y-[3.5px] -rotate-45" : "w-4"}`} />
          </button>
        </div>
        {menuOpen && (
          <div className="menu-drop absolute inset-x-0 top-full h-[calc(100dvh-68px)] bg-[#681722] px-6 py-10 text-[#f7f2ea] md:hidden" id="mobile-menu">
            <nav aria-label="Mobile" className="flex flex-col gap-6 font-display text-5xl tracking-[-0.04em]">
              {sections.slice(1).map((s) => (
                <a href={`#${s.id}`} key={s.id} onClick={() => setMenuOpen(false)}>
                  {s.label}
                </a>
              ))}
            </nav>
            <button
              className="mt-12 flex w-full items-center justify-between rounded-full bg-[#f2eee7] py-2 pl-6 pr-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#171311]"
              onClick={() => openBooking()}
            >
              Book a chair
              <span className="grid size-11 place-items-center rounded-full bg-[#171311] text-white"><Arrow /></span>
            </button>
          </div>
        )}
      </header>

      {/* Quick jump rail (desktop) */}
      <nav aria-label="Jump to section" className="rail fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 lg:flex">
        {sections.map((s, i) => (
          <a
            aria-current={active === s.id ? "true" : undefined}
            className={`rail-item ${active === s.id ? "is-active" : ""} ${["top", "services", "visit"].includes(active) ? "on-dark" : ""}`}
            href={`#${s.id}`}
            key={s.id}
          >
            <span className="rail-label">{s.label}</span>
            <span className="rail-num">{String(i + 1).padStart(2, "0")}</span>
          </a>
        ))}
      </nav>

      <main className="overflow-x-clip bg-[#f2eee7] text-[#171311]" id="main">
        <section id="top" className="snap relative min-h-[100svh] bg-[#6e1722] text-[#f7f2ea]">
          <div className="absolute inset-0 overflow-hidden">
            <img
              alt="Editorial portrait with sculpted, glossy wet-look waves"
              className="hero-img absolute inset-0 h-full w-full object-cover object-[62%_center] md:left-auto md:w-[58%] md:object-center"
              fetchPriority="high"
              height={1280}
              sizes="(min-width: 768px) 58vw, 100vw"
              src={`${base}assets/solace-editorial.webp`}
              srcSet={`${base}assets/solace-editorial-640.webp 640w, ${base}assets/solace-editorial.webp 960w`}
              width={960}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#691722] via-[#691722]/70 to-[#691722]/0 md:via-[#691722]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3b0810]/85 via-[#3b0810]/10 to-transparent md:from-[#3b0810]/45" />
            <div className="noise absolute inset-0 opacity-25" />
          </div>

          <div className="relative mx-auto flex min-h-[100svh] max-w-[1500px] flex-col justify-end px-5 pb-16 pt-32 md:justify-center md:px-10 md:pb-0 lg:px-14">
            <p className="fade-up mb-6 text-[11px] font-semibold uppercase tracking-[0.3em] md:mb-10">
              Cut · Colour · Gloss — Hair studio, <Ph>[Neighbourhood]</Ph> Singapore
            </p>
            <h1 className="max-w-[900px] font-display text-[clamp(4.25rem,10.5vw,10.5rem)] leading-[0.8] tracking-[-0.065em]">
              <Letters text="The art" />
              <br />
              <span className="ml-[10vw] italic md:ml-[16vw]">
                <Letters start={420} text="of you." />
              </span>
            </h1>
            <div className="fade-up mt-10 flex flex-wrap items-end justify-between gap-6 md:mt-14" style={{ animationDelay: "900ms" }}>
              <div className="flex flex-wrap items-center gap-5">
                <button
                  className="group flex items-center gap-4 rounded-full bg-[#f2eee7] py-2 pl-6 pr-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#171311] transition-transform active:scale-[0.97]"
                  onClick={() => openBooking()}
                >
                  Reserve your chair
                  <span className="grid size-11 place-items-center rounded-full bg-[#171311] text-white transition-transform group-hover:rotate-[-45deg]">
                    <Arrow />
                  </span>
                </button>
                <a className="min-h-11 border-b border-white/60 py-2 text-xs font-semibold uppercase tracking-[0.16em]" href="#services">
                  See the menu
                </a>
              </div>
              <p className="hidden max-w-[230px] text-right text-sm leading-relaxed text-white/80 md:block">
                Cutting, colour and ritual treatments for hair that feels distinctly your own.
              </p>
            </div>
          </div>
          <p className="absolute bottom-6 right-6 hidden origin-bottom-right rotate-90 text-[10px] uppercase tracking-[0.28em] text-white/70 lg:block">
            Solace Lookbook — Issue 01
          </p>
        </section>

        <div aria-hidden="true" className="marquee overflow-hidden border-y border-[#171311] py-4 text-[11px] font-semibold uppercase tracking-[0.22em]">
          <div className="marquee-track flex w-max items-center gap-8">
            {[0, 1].map((g) => (
              <div className="flex items-center gap-8" key={g}>
                <span>Cut with intention</span><i>✦</i><span>Colour with dimension</span><i>✦</i>
                <span>Gloss that mirrors light</span><i>✦</i><span>Book on WhatsApp</span><i>✦</i>
              </div>
            ))}
          </div>
        </div>

        <section id="about" className="snap mx-auto grid max-w-[1500px] gap-12 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-[0.55fr_1.45fr] lg:px-14">
          <div>
            <p className="eyebrow">The Solace point of view</p>
            <span className="mt-8 block h-px w-20 bg-[#171311]" />
          </div>
          <div>
            <h2 className="reveal max-w-[940px] font-display text-[clamp(3.25rem,6.7vw,7rem)] leading-[0.91] tracking-[-0.055em]">
              Not a makeover.
              <br />
              <span className="italic text-[#8b1e2e]">A revelation.</span>
            </h2>
            <div className="mt-12 grid gap-9 md:ml-[35%] md:grid-cols-2">
              <p className="text-[15px] leading-[1.75] text-[#4f4843]">
                We believe the best hair doesn't announce the salon. It reveals the person. Every appointment begins with listening and ends with something effortless, expressive and alive.
              </p>
              <p className="text-[15px] leading-[1.75] text-[#4f4843]">
                Our stylists blend exacting technique with an instinct for shape, tone and movement. This is beauty on your terms, never ours.
              </p>
            </div>
            <ol className="mt-16 grid gap-px overflow-hidden border border-[#171311]/15 bg-[#171311]/15 sm:grid-cols-3">
              {[
                ["Listen", "A proper consultation before any scissors come out."],
                ["Craft", "Cut and colour shaped to your face, hair type and routine."],
                ["Finish", "We show you how to style it at home in five minutes."],
              ].map(([title, body], i) => (
                <li className="bg-[#f2eee7] p-6 md:p-8" key={title}>
                  <span className="text-[11px] tracking-[0.2em] text-[#8b1e2e]">0{i + 1}</span>
                  <p className="mt-3 font-display text-3xl tracking-[-0.03em]">{title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5f5751]">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="services" className="snap bg-[#191514] px-5 py-24 text-[#f2eee7] md:px-10 md:py-32 lg:px-14">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
              <div>
                <p className="eyebrow text-white/60">The menu</p>
                <h2 className="mt-5 font-display text-6xl tracking-[-0.05em] md:text-8xl">Our signatures</h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-white/65">
                Consultation included with every visit. Prices in SGD, starting rates: final quote depends on hair length and density.
              </p>
            </div>

            <div aria-label="Service categories" className="no-scrollbar -mx-5 mb-2 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0" role="tablist">
              {menu.map((g) => (
                <button
                  aria-controls="menu-panel"
                  aria-selected={tab === g.id}
                  className={`min-h-11 shrink-0 rounded-full border px-5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    tab === g.id ? "border-[#f2eee7] bg-[#f2eee7] text-[#171311]" : "border-white/30 text-white/80 hover:border-white/70"
                  }`}
                  id={`tab-${g.id}`}
                  key={g.id}
                  onClick={() => setTab(g.id)}
                  role="tab"
                >
                  {g.label}
                </button>
              ))}
            </div>

            <div aria-labelledby={`tab-${tab}`} className="tab-panel mt-8 border-t border-white/25" id="menu-panel" key={tab} role="tabpanel">
              {group.items.map((service, i) => (
                <button
                  aria-label={`Book ${service.name}, from ${service.price} dollars`}
                  className="service-row group grid w-full grid-cols-[32px_1fr_auto] items-center gap-x-3 gap-y-1 border-b border-white/25 py-6 text-left md:grid-cols-[70px_1.3fr_1fr_110px_auto] md:py-7"
                  key={service.name}
                  onClick={() => openBooking(service.name)}
                  style={{ animationDelay: `${i * 45}ms` }}
                >
                  <span className="text-[11px] tracking-[0.2em] text-white/50">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[28px] leading-tight tracking-[-0.03em] transition-transform group-hover:translate-x-2 group-active:translate-x-2 md:text-4xl xl:text-5xl">
                    {service.name}
                  </span>
                  <span className="col-start-2 row-start-2 text-[13px] text-white/60 md:col-start-auto md:row-start-auto">
                    {service.note}
                    <span className="md:hidden"> · {service.time}</span>
                  </span>
                  <span className="hidden text-xs uppercase tracking-[0.16em] text-white/55 md:block">{service.time}</span>
                  <span className="col-start-3 row-span-2 row-start-1 flex items-center gap-4 text-xs uppercase tracking-[0.14em] md:col-start-auto md:row-span-1 md:row-start-auto">
                    <span className="tabular-nums">
                      <span className="text-white/55">from </span>${service.price}
                    </span>
                    <span className="grid size-10 place-items-center rounded-full border border-white/35 transition-colors group-hover:bg-[#f2eee7] group-hover:text-[#171311] group-active:bg-[#f2eee7] group-active:text-[#171311]">
                      <Arrow diagonal />
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-6 text-xs text-white/55">
              <Ph>Sample menu and prices for this demo. To be replaced with the salon's own list.</Ph>
            </p>
          </div>
        </section>

        <section id="gloss" className="snap relative min-h-[700px] overflow-hidden bg-[#cabfb1] md:min-h-[780px]">
          <div className="absolute right-0 top-0 h-full w-full md:w-[58%]">
            <img
              alt=""
              className="h-full w-full scale-125 object-cover object-[40%_30%]"
              height={1280}
              loading="lazy"
              src={`${base}assets/solace-editorial.webp`}
              width={960}
            />
            <div className="absolute inset-0 bg-[#7b1d2b]/10 mix-blend-color" />
          </div>
          <div className="relative mx-auto flex min-h-[700px] max-w-[1500px] items-end px-5 py-16 md:min-h-[780px] md:items-center md:px-10 lg:px-14">
            <div className="w-full bg-[#f2eee7] p-8 shadow-[0_30px_80px_-40px_rgba(23,19,17,0.5)] md:w-[52%] md:p-14 lg:w-[47%] lg:p-16">
              <p className="eyebrow">Our current obsession</p>
              <h2 className="mt-8 font-display text-[clamp(3.4rem,6vw,6rem)] leading-[0.88] tracking-[-0.055em]">
                Liquid
                <br />
                <span className="italic text-[#8b1e2e]">mirror shine.</span>
              </h2>
              <p className="mt-8 max-w-md text-[15px] leading-[1.7] text-[#5f5751]">
                Our high-gloss ritual seals the cuticle, amplifies tone and leaves hair impossibly reflective, without weighing it down.
              </p>
              <dl className="mt-8 grid max-w-sm grid-cols-2 border-y border-[#171311]/15 py-4 text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5f5751]">Time</dt>
                  <dd className="mt-1">60 min</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-[#5f5751]">From</dt>
                  <dd className="mt-1 tabular-nums">S$95</dd>
                </div>
              </dl>
              <button
                className="mt-8 flex min-h-11 items-center gap-3 border-b border-[#171311] text-xs font-semibold uppercase tracking-[0.18em]"
                onClick={() => openBooking("Liquid Mirror Gloss")}
              >
                Book the ritual <Arrow diagonal />
              </button>
            </div>
          </div>
        </section>

        <section id="visit" className="snap bg-[#7c1c2a] px-5 pb-8 pt-24 text-[#f7f2ea] md:px-10 md:pt-28 lg:px-14">
          <div className="mx-auto max-w-[1500px]">
            <div className="grid gap-14 border-b border-white/30 pb-20 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="eyebrow text-white/65">Come as you are</p>
                <h2 className="mt-6 font-display text-[clamp(4rem,9vw,9rem)] leading-[0.8] tracking-[-0.06em]">
                  Your chair
                  <br />
                  <span className="italic">is waiting.</span>
                </h2>
                <div className="mt-12 flex flex-wrap items-center gap-4">
                  <button
                    className="group flex items-center gap-4 rounded-full bg-[#f2eee7] py-2 pl-6 pr-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#171311] transition-transform active:scale-[0.97]"
                    onClick={() => openBooking()}
                  >
                    Book an appointment
                    <span className="grid size-11 place-items-center rounded-full bg-[#171311] text-white transition-transform group-hover:rotate-[-45deg]">
                      <Arrow />
                    </span>
                  </button>
                  <a
                    className="flex min-h-11 items-center gap-2 rounded-full border border-white/50 px-5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-white/10"
                    href={`https://wa.me/${WHATSAPP}`}
                    rel="noopener"
                    target="_blank"
                  >
                    <WhatsAppIcon className="size-4" /> Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="grid content-end gap-10">
                <div className="map-ph grid aspect-[16/9] place-items-center border border-white/25 text-center">
                  <p className="px-6 text-sm text-white/80">
                    <Ph>[Google Map embed: goes here once the address is confirmed]</Ph>
                  </p>
                </div>
                <div className="grid gap-10 text-[15px] sm:grid-cols-2">
                  <div>
                    <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-white/65">Visit</p>
                    <p className="leading-relaxed">
                      <Ph>[Unit no., street name]</Ph>
                      <br />
                      <Ph>Singapore [postal code]</Ph>
                    </p>
                  </div>
                  <div>
                    <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-white/65">Hours</p>
                    <p className="leading-relaxed">
                      <Ph>[Tue–Sun · 10am–7pm]</Ph>
                      <br />
                      <Ph>[Closed Mondays]</Ph>
                    </p>
                  </div>
                  <div>
                    <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-white/65">WhatsApp</p>
                    <a className="border-b border-white/40" href={`https://wa.me/${WHATSAPP}`} rel="noopener" target="_blank">
                      <Ph>+65 [XXXX XXXX]</Ph>
                    </a>
                  </div>
                  <div>
                    <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-white/65">Follow</p>
                    <Ph>@[instagram handle]</Ph>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 pt-6 text-[11px] uppercase tracking-[0.18em] text-white/65 md:flex-row md:justify-between">
              <p>© 2026 Solace Hair Studio</p>
              <p>Concept demo · details in [brackets] are placeholders</p>
            </div>
          </div>
        </section>
      </main>

      <a
        aria-label="Chat with us on WhatsApp"
        className={`wa-fab fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-[#171311] text-[#f2eee7] shadow-xl transition-all md:hidden ${
          scrolled && !menuOpen ? "" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        href={`https://wa.me/${WHATSAPP}`}
        rel="noopener"
        target="_blank"
      >
        <WhatsAppIcon className="size-6" />
      </a>

      {booking !== null && <BookingDialog initial={booking} onClose={() => setBooking(null)} />}
    </>
  );
}

function BookingDialog({ initial, onClose }: { initial: string; onClose: () => void }) {
  const firstField = useRef<HTMLInputElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const [phoneError, setPhoneError] = useState("");
  const [sent, setSent] = useState<{ ref: string; url: string } | null>(null);
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    firstField.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close.current();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const phone = sgMobile(String(data.get("phone")));
    if (!phone) {
      setPhoneError("Enter an 8-digit Singapore mobile starting with 8 or 9.");
      (event.currentTarget.elements.namedItem("phone") as HTMLInputElement).focus();
      return;
    }
    const name = String(data.get("name")).trim();
    localStorage.setItem("solace-name", name);
    localStorage.setItem("solace-phone", phone);
    const ref = `SOL-${Math.floor(1000 + Math.random() * 9000)}`;
    const date = new Date(`${data.get("date")}T00:00`).toLocaleDateString("en-SG", { weekday: "short", day: "numeric", month: "short" });
    const lines = [
      "Hi Solace, I'd like to book an appointment.",
      `Ref: ${ref}`,
      `Name: ${name}`,
      `Mobile: ${phone}`,
      `Service: ${data.get("service")}`,
      `Preferred date: ${date}`,
      `Time: ${data.get("time")}`,
    ];
    const notes = String(data.get("notes")).trim();
    if (notes) lines.push(`Notes: ${notes}`);
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
    setSent({ ref, url });
    window.open(url, "_blank", "noopener");
  };

  const field = "w-full border-b border-[#171311]/40 bg-transparent py-3 text-base outline-none transition-colors focus:border-[#8b1e2e]";
  const label = "grid gap-1 text-[11px] font-semibold uppercase tracking-[0.18em]";

  return (
    <div
      aria-labelledby="booking-title"
      aria-modal="true"
      className="dialog-backdrop fixed inset-0 z-50 grid place-items-end bg-[#171311]/80 backdrop-blur-md sm:place-items-center sm:p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
    >
      <div className="dialog-panel relative max-h-[92dvh] w-full max-w-xl overflow-y-auto bg-[#f2eee7] p-6 pb-8 shadow-2xl sm:p-10 md:p-12">
        <button
          aria-label="Close booking form"
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-[#171311]/30 text-xl transition-colors hover:bg-[#171311] hover:text-white"
          onClick={onClose}
        >
          ×
        </button>

        {sent ? (
          <div aria-live="polite">
            <p className="eyebrow text-[#8b1e2e]">Almost there</p>
            <h2 className="mt-5 font-display text-5xl tracking-[-0.05em]" id="booking-title">
              Send it on WhatsApp.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5f5751]">
              Your request <strong className="text-[#171311]">{sent.ref}</strong> is ready in WhatsApp. Press send and the studio will confirm your stylist and time.
            </p>
            <a
              className="mt-8 flex min-h-12 items-center justify-between bg-[#171311] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white"
              href={sent.url}
              rel="noopener"
              target="_blank"
            >
              <span className="flex items-center gap-3"><WhatsAppIcon className="size-4" /> Open WhatsApp again</span>
              <Arrow />
            </a>
            <button className="mt-4 min-h-11 text-xs font-semibold uppercase tracking-[0.18em] underline underline-offset-4" onClick={onClose}>
              Back to the site
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow text-[#8b1e2e]">Begin your visit</p>
            <h2 className="mt-5 pr-10 font-display text-5xl tracking-[-0.05em] md:text-6xl" id="booking-title">
              Save your chair.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#625a54]">
              Tell us what you're after. We'll open WhatsApp with your request ready to send, and the studio confirms the time.
            </p>
            <form className="mt-8 grid gap-5" onSubmit={submit}>
              <label className={label}>
                Your name
                <input autoComplete="name" className={field} defaultValue={localStorage.getItem("solace-name") ?? ""} name="name" placeholder="First and last name" ref={firstField} required />
              </label>
              <label className={label}>
                Mobile
                <input
                  aria-describedby="phone-hint"
                  aria-invalid={phoneError ? true : undefined}
                  autoComplete="tel"
                  className={field}
                  defaultValue={localStorage.getItem("solace-phone") ?? ""}
                  inputMode="tel"
                  name="phone"
                  onChange={() => phoneError && setPhoneError("")}
                  placeholder="9123 4567"
                  required
                  type="tel"
                />
                <span className={`text-xs font-normal normal-case tracking-normal ${phoneError ? "text-[#a3122a]" : "text-[#6b625c]"}`} id="phone-hint" role={phoneError ? "alert" : undefined}>
                  {phoneError || "Singapore mobile, so the studio can reply."}
                </span>
              </label>
              <label className={label}>
                Service
                <select className={field} defaultValue={initial || allServices[0]} name="service">
                  {menu.map((g) => (
                    <optgroup key={g.id} label={g.label}>
                      {g.items.map((s) => (
                        <option key={s.name}>{s.name}</option>
                      ))}
                    </optgroup>
                  ))}
                  <option>Not sure yet: need a consultation</option>
                </select>
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={label}>
                  Preferred date
                  <input className={field} defaultValue={today} min={today} name="date" required type="date" />
                </label>
                <label className={label}>
                  Time
                  <select className={field} name="time">
                    {times.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className={label}>
                Notes <span className="font-normal normal-case tracking-normal text-[#6b625c]">(optional)</span>
                <textarea className={`${field} resize-none`} name="notes" placeholder="Hair length, reference photo, stylist preference…" rows={2} />
              </label>
              <button className="mt-2 flex min-h-12 items-center justify-between bg-[#171311] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#8b1e2e]" type="submit">
                <span className="flex items-center gap-3"><WhatsAppIcon className="size-4" /> Request on WhatsApp</span>
                <Arrow />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
