import { useEffect, useState } from "react";

const services = [
  { number: "01", name: "The Signature Cut", note: "Shape, movement, finish", price: "from $95" },
  { number: "02", name: "Chromatic Color", note: "Dimensional, luminous color", price: "from $180" },
  { number: "03", name: "Gloss Ritual", note: "High-shine treatment + style", price: "from $75" },
  { number: "04", name: "Editorial Styling", note: "Event and camera-ready hair", price: "from $125" },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "size-4 -rotate-45" : "size-4"}
      fill="none"
      viewBox="0 0 18 18"
    >
      <path d="M2 9h13M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = bookingOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bookingOpen]);

  const openBooking = () => {
    setMenuOpen(false);
    setBookingOpen(true);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f2eee7] text-[#171311]">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/25 text-[#f7f2ea]">
        <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 md:h-[86px] md:px-10 lg:px-14">
          <a className="font-display text-[27px] tracking-[-0.05em]" href="#top">
            SOLACE
          </a>
          <nav className="hidden items-center gap-9 text-[11px] font-medium uppercase tracking-[0.18em] md:flex">
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#about">Our Story</a>
            <a className="nav-link" href="#contact">Visit</a>
          </nav>
          <button
            className="hidden items-center gap-3 border-b border-white/60 pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] transition-opacity hover:opacity-60 md:flex"
            onClick={openBooking}
          >
            Book a chair <Arrow diagonal />
          </button>
          <button
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="flex size-10 flex-col items-end justify-center gap-1.5 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="h-px w-6 bg-current" />
            <span className="h-px w-4 bg-current" />
          </button>
        </div>
        {menuOpen && (
          <div className="absolute inset-x-0 top-full border-t border-white/20 bg-[#681722] px-6 py-8 md:hidden">
            <nav className="flex flex-col gap-6 font-display text-4xl">
              <a onClick={() => setMenuOpen(false)} href="#services">Services</a>
              <a onClick={() => setMenuOpen(false)} href="#about">Our Story</a>
              <a onClick={() => setMenuOpen(false)} href="#contact">Visit</a>
              <button className="mt-3 flex items-center gap-3 text-left text-xl uppercase" onClick={openBooking}>
                Book a chair <Arrow diagonal />
              </button>
            </nav>
          </div>
        )}
      </header>

      <section id="top" className="relative min-h-[780px] bg-[#6e1722] text-[#f7f2ea] md:min-h-[850px]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            alt="Editorial portrait with sculpted wet-look hair"
            className="absolute inset-0 h-full w-full object-cover object-[62%_center] md:left-auto md:w-[58%] md:object-center"
            src="/assets/solace-editorial.png"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#691722] via-[#691722]/75 to-[#691722]/5 md:via-[#691722]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3b0810]/45 via-transparent to-transparent" />
          <div className="noise absolute inset-0 opacity-25" />
        </div>

        <div className="relative mx-auto flex min-h-[780px] max-w-[1500px] flex-col justify-end px-5 pb-20 pt-32 md:min-h-[850px] md:justify-center md:px-10 md:pb-0 lg:px-14">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.34em] md:mb-10">
            Hair as personal expression · Brooklyn, NY
          </p>
          <h1 className="max-w-[900px] font-display text-[clamp(4.5rem,10.5vw,10.5rem)] leading-[0.76] tracking-[-0.065em]">
            The art
            <br />
            <span className="ml-[12vw] italic md:ml-[16vw]">of you.</span>
          </h1>
          <div className="mt-11 flex items-end justify-between md:mt-14">
            <button
              className="group flex items-center gap-4 rounded-full bg-[#f2eee7] py-2 pl-6 pr-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171311]"
              onClick={openBooking}
            >
              Reserve your moment
              <span className="grid size-10 place-items-center rounded-full bg-[#171311] text-white transition-transform group-hover:rotate-[-45deg]">
                <Arrow />
              </span>
            </button>
            <p className="hidden max-w-[210px] text-right text-xs leading-relaxed text-white/70 md:block">
              Cutting, color, and ritual treatments for hair that feels distinctly your own.
            </p>
          </div>
        </div>
        <p className="absolute bottom-6 right-6 hidden rotate-90 origin-bottom-right text-[9px] uppercase tracking-[0.28em] text-white/60 lg:block">
          Solace Lookbook — Issue 01
        </p>
      </section>

      <div className="marquee overflow-hidden border-y border-[#171311] py-4 text-[11px] font-semibold uppercase tracking-[0.22em]">
        <div className="marquee-track flex w-max items-center gap-8">
          {[0, 1].map((group) => (
            <div className="flex items-center gap-8" key={group}>
              <span>Cut with intention</span><i>✦</i><span>Color with dimension</span><i>✦</i>
              <span>Style without rules</span><i>✦</i><span>Brooklyn, New York</span><i>✦</i>
            </div>
          ))}
        </div>
      </div>

      <section id="about" className="mx-auto grid max-w-[1500px] gap-12 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-[0.55fr_1.45fr] lg:px-14">
        <div>
          <p className="eyebrow">The Solace point of view</p>
          <span className="mt-8 block h-px w-20 bg-[#171311]" />
        </div>
        <div>
          <h2 className="max-w-[940px] font-display text-[clamp(3.25rem,6.7vw,7rem)] leading-[0.91] tracking-[-0.055em]">
            Not a makeover.
            <br />
            <span className="italic text-[#8b1e2e]">A revelation.</span>
          </h2>
          <div className="mt-12 grid gap-9 md:ml-[35%] md:grid-cols-2">
            <p className="text-sm leading-[1.75] text-[#4f4843]">
              We believe the best hair doesn’t announce the salon—it reveals the person. Every appointment begins with listening and ends with something effortless, expressive, and alive.
            </p>
            <p className="text-sm leading-[1.75] text-[#4f4843]">
              Our artists blend exacting technique with an instinct for shape, tone, and movement. This is beauty on your terms, never ours.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#191514] px-5 py-24 text-[#f2eee7] md:px-10 md:py-32 lg:px-14">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-14 flex items-end justify-between md:mb-20">
            <div>
              <p className="eyebrow text-white/50">The menu</p>
              <h2 className="mt-5 font-display text-6xl tracking-[-0.05em] md:text-8xl">Our signatures</h2>
            </div>
            <p className="hidden text-xs uppercase tracking-[0.16em] text-white/45 md:block">Consultation included</p>
          </div>
          <div className="border-t border-white/25">
            {services.map((service) => (
              <button
                className="service-row group grid w-full grid-cols-[40px_1fr_auto] items-center gap-2 border-b border-white/25 py-6 text-left md:grid-cols-[70px_1fr_1fr_auto] md:py-8"
                key={service.number}
                onClick={openBooking}
              >
                <span className="text-[10px] tracking-[0.2em] text-white/40">{service.number}</span>
                <span className="font-display text-3xl tracking-[-0.03em] transition-transform group-hover:translate-x-2 md:text-5xl">
                  {service.name}
                </span>
                <span className="hidden text-xs text-white/45 md:block">{service.note}</span>
                <span className="flex items-center gap-5 text-[10px] uppercase tracking-[0.18em]">
                  {service.price}
                  <span className="grid size-9 place-items-center rounded-full border border-white/35"><Arrow diagonal /></span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="relative min-h-[700px] overflow-hidden bg-[#cabfb1] md:min-h-[780px]">
        <div className="absolute right-0 top-0 h-full w-full md:w-[58%]">
          <img
            alt="Glossy hair detail from the Solace editorial"
            className="h-full w-full scale-110 object-cover object-[45%_center]"
            src="/assets/solace-editorial.png"
          />
          <div className="absolute inset-0 bg-[#7b1d2b]/10 mix-blend-color" />
        </div>
        <div className="relative mx-auto flex min-h-[700px] max-w-[1500px] items-end px-5 py-16 md:min-h-[780px] md:items-center md:px-10 lg:px-14">
          <div className="w-full bg-[#f2eee7] p-8 md:w-[52%] md:p-14 lg:w-[47%] lg:p-16">
            <p className="eyebrow">Our current obsession</p>
            <h2 className="mt-8 font-display text-[clamp(3.4rem,6vw,6rem)] leading-[0.88] tracking-[-0.055em]">
              Liquid
              <br />
              <span className="italic text-[#8b1e2e]">mirror shine.</span>
            </h2>
            <p className="mt-8 max-w-md text-sm leading-[1.7] text-[#5f5751]">
              Our new high-gloss ritual seals the cuticle, amplifies tone, and leaves hair impossibly reflective—without weighing it down.
            </p>
            <button className="mt-10 flex items-center gap-3 border-b border-[#171311] pb-1 text-[10px] font-semibold uppercase tracking-[0.18em]" onClick={openBooking}>
              Discover the ritual <Arrow diagonal />
            </button>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#7c1c2a] px-5 pb-8 pt-24 text-[#f7f2ea] md:px-10 md:pt-28 lg:px-14">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-14 border-b border-white/30 pb-20 md:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="eyebrow text-white/55">Come as you are</p>
              <h2 className="mt-6 font-display text-[clamp(4rem,9vw,9rem)] leading-[0.8] tracking-[-0.06em]">
                Your chair
                <br /><span className="italic">is waiting.</span>
              </h2>
              <button className="group mt-12 flex items-center gap-4 rounded-full bg-[#f2eee7] py-2 pl-6 pr-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171311]" onClick={openBooking}>
                Book an appointment
                <span className="grid size-10 place-items-center rounded-full bg-[#171311] text-white transition-transform group-hover:rotate-[-45deg]"><Arrow /></span>
              </button>
            </div>
            <div className="grid content-end gap-10 text-sm md:grid-cols-2">
              <div>
                <p className="mb-4 text-[9px] uppercase tracking-[0.22em] text-white/50">Visit</p>
                <p className="leading-relaxed">118 Wythe Avenue<br />Brooklyn, NY 11249</p>
              </div>
              <div>
                <p className="mb-4 text-[9px] uppercase tracking-[0.22em] text-white/50">Hours</p>
                <p className="leading-relaxed">Tue–Sat · 10–7<br />Sunday · 11–5</p>
              </div>
              <div>
                <p className="mb-4 text-[9px] uppercase tracking-[0.22em] text-white/50">Contact</p>
                <a className="border-b border-white/40" href="mailto:hello@solace.salon">hello@solace.salon</a>
              </div>
              <div>
                <p className="mb-4 text-[9px] uppercase tracking-[0.22em] text-white/50">Follow</p>
                <a className="border-b border-white/40" href="#top">Instagram</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 pt-6 text-[9px] uppercase tracking-[0.18em] text-white/50 md:flex-row md:justify-between">
            <p>© 2025 Solace Studio</p>
            <p>Beauty, individually defined</p>
          </div>
        </div>
      </footer>

      {bookingOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#171311]/80 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Book an appointment">
          <div className="relative w-full max-w-xl bg-[#f2eee7] p-7 shadow-2xl md:p-12">
            <button className="absolute right-5 top-5 grid size-9 place-items-center rounded-full border border-[#171311]/30 text-xl" aria-label="Close booking form" onClick={() => setBookingOpen(false)}>×</button>
            <p className="eyebrow text-[#8b1e2e]">Begin your visit</p>
            <h2 className="mt-5 font-display text-5xl tracking-[-0.05em] md:text-6xl">Save your chair.</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#625a54]">Tell us what you’re looking for. Our studio concierge will confirm the perfect artist and time.</p>
            <form className="mt-9 grid gap-5" onSubmit={(event) => { event.preventDefault(); setBookingOpen(false); }}>
              <label className="grid gap-2 text-[9px] font-semibold uppercase tracking-[0.18em]">
                Your name
                <input required className="border-b border-[#171311]/40 bg-transparent py-3 text-sm outline-none focus:border-[#8b1e2e]" placeholder="First and last name" />
              </label>
              <label className="grid gap-2 text-[9px] font-semibold uppercase tracking-[0.18em]">
                Email
                <input required type="email" className="border-b border-[#171311]/40 bg-transparent py-3 text-sm outline-none focus:border-[#8b1e2e]" placeholder="you@example.com" />
              </label>
              <label className="grid gap-2 text-[9px] font-semibold uppercase tracking-[0.18em]">
                I’m interested in
                <select className="border-b border-[#171311]/40 bg-transparent py-3 text-sm outline-none focus:border-[#8b1e2e]">
                  <option>Signature Cut</option><option>Chromatic Color</option><option>Gloss Ritual</option><option>Editorial Styling</option>
                </select>
              </label>
              <button className="mt-3 flex items-center justify-between bg-[#171311] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white" type="submit">
                Request appointment <Arrow />
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
