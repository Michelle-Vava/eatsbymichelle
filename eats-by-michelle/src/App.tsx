import { Instagram, Phone } from 'lucide-react';
import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { site, cuisines, favourites, howItsCooked, mealPrepSteps, prices } from './data/site';
import { photos } from './data/photos';
import Lightbox from './components/Lightbox';
import { useActiveSection, useReveal } from './motion';
import logo from './assets/web/logo-round-160.webp';
import hero from './assets/web/IMG_1591-1200.webp';
import heroSmall from './assets/web/IMG_1591-800.webp';
import kitchen from './assets/web/IMG_0890-800.webp';
import cateringBg from './assets/web/IMG_0840-1200.webp';

const heroSlides = [photos[1], photos[2], photos[4]];

const nav = [
  { href: '#about', label: 'About' },
  { href: '#food', label: 'The food' },
  { href: '#meal-prep', label: 'Meal prep' },
  { href: '#catering', label: 'Catering' },
  { href: '#contact', label: 'Contact' },
];

/** Inline CSS custom properties (stagger delay, slide index). */
const vars = (v: Record<string, string | number>) => v as CSSProperties;
const delay = (i: number) => vars({ '--d': `${Math.round(i * 90)}ms` });

/* ───────────── Shared bits ───────────── */

function InstagramButton({ className = 'btn btn-outline' }: { className?: string }) {
  return (
    <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={className}>
      <Instagram className="h-4 w-4" aria-hidden="true" />
      {site.instagramHandle}
    </a>
  );
}

function PausedBadge({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`reveal inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
        light ? 'border-ink/30 text-ink' : 'border-gold/50 text-gold-light'
      }`}
    >
      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
      Paused · back in {site.returnYear}
    </span>
  );
}

function Heading({
  num,
  eyebrow,
  children,
  center = false,
}: {
  num: string;
  eyebrow: string;
  children: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`reveal ${center ? 'text-center' : ''}`}>
      <p className="eyebrow">
        <span className="opacity-60">{num}</span> <span aria-hidden="true">—</span> {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-6xl">{children}</h2>
      <span className={`gold-rule mt-5 block h-px w-16 bg-gold ${center ? 'mx-auto origin-center' : ''}`} aria-hidden="true" />
    </div>
  );
}

/* ───────────── Top of page ───────────── */

function Notice() {
  return (
    <div className="bg-gold px-4 py-2.5 text-center text-sm font-medium text-ink">
      Weekly meal prep returns in {site.returnYear}.{' '}
      <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
        Follow on Instagram
      </a>{' '}
      for updates.
    </div>
  );
}

function NavLinks({ active, onPick, mobile = false }: { active: string; onPick: (id: string) => void; mobile?: boolean }) {
  return nav.map((n) => {
    const id = n.href.slice(1);
    const isActive = active === id;
    return (
      <a
        key={n.href}
        href={n.href}
        data-nav={id}
        aria-current={isActive ? 'location' : undefined}
        onClick={() => onPick(id)}
        className={`nav-link ${mobile ? 'shrink-0 py-1' : ''} ${isActive ? 'is-active' : ''}`}
      >
        {n.label}
      </a>
    );
  });
}

function Header() {
  const [active, setActive] = useActiveSection(nav.map((n) => n.href.slice(1)));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a href="#top" className="logo-link flex items-center gap-3" onClick={() => setActive('')}>
          <img src={logo} alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
          <span className="font-serif text-xl font-semibold text-gold-light">{site.name}</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm md:flex">
          <NavLinks active={active} onPick={setActive} />
        </nav>
        <a
          href={site.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${site.instagramHandle}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 text-gold-light md:hidden"
        >
          <Instagram className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
      <nav aria-label="Sections" className="mobile-nav flex gap-6 overflow-x-auto px-5 pb-2 text-sm md:hidden">
        <NavLinks active={active} onPick={setActive} mobile />
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-glow relative px-5 pt-12 pb-16 sm:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div>
          <p className="eyebrow intro" style={vars({ '--d': '0ms' })}>
            Home cooking · {site.city}, Nova Scotia
          </p>
          <h1 className="intro mt-4 font-serif text-5xl font-semibold leading-[1.05] sm:text-7xl" style={vars({ '--d': '120ms' })}>
            Comfort food, <em className="shimmer-text">elevated.</em>
          </h1>
          <p className="intro mt-5 max-w-md text-lg text-muted" style={vars({ '--d': '260ms' })}>
            Wholesome, globally inspired comfort food with lots of flavour: {cuisines.slice(0, -1).join(', ')} and{' '}
            {cuisines.at(-1)}. {site.tagline}.
          </p>
          <div className="intro mt-8 flex flex-wrap gap-3" style={vars({ '--d': '400ms' })}>
            <a href="#food" className="btn btn-primary">
              See the food
            </a>
            <InstagramButton />
          </div>
        </div>
        <div className="hero-frame intro relative aspect-4/3 overflow-hidden rounded-2xl" style={vars({ '--d': '200ms' })}>
          <img
            src={hero}
            srcSet={`${heroSmall} 800w, ${hero} 1200w`}
            sizes="(min-width: 768px) 560px, 100vw"
            alt="Biryani topped with crispy onions and fresh coriander"
            width={1200}
            height={900}
            fetchPriority="high"
            className="hero-slide absolute inset-0 h-full w-full object-cover"
            style={vars({ '--i': 0 })}
          />
          {heroSlides.map((p, i) => (
            <img
              key={p.src}
              src={p.src}
              alt=""
              width={p.w}
              height={p.h}
              decoding="async"
              className="hero-slide hero-slide-next absolute inset-0 h-full w-full object-cover"
              style={vars({ '--i': i + 1 })}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PhotoRibbon() {
  // Two identical strips make the loop seamless; the copy is hidden from screen readers.
  const strip = (copy: boolean) => (
    <div className="flex shrink-0 gap-4 pr-4" aria-hidden={copy || undefined}>
      {photos.map((p) => (
        <img
          key={p.src}
          src={p.src}
          alt={copy ? '' : p.alt}
          width={p.w}
          height={p.h}
          loading="lazy"
          decoding="async"
          className="h-40 w-auto shrink-0 rounded-xl object-cover sm:h-52"
        />
      ))}
    </div>
  );
  return (
    <div className="ribbon border-y border-line py-6">
      <div className="ribbon-track flex w-max">
        {strip(false)}
        {strip(true)}
      </div>
    </div>
  );
}

/* ───────────── 01 About: photo + story, dark ───────────── */

function About() {
  const points = [
    {
      title: 'No Boring Chicken Breast',
      body: 'Proteins are the star. Oxtail, short rib, brisket and juicy thighs, marinated overnight and cooked low and slow.',
    },
    {
      title: 'Customized to You',
      body: "Tell me your spice level and what you don't eat. Want something off the menu? Custom dishes are $25.",
    },
    {
      title: 'Fresh every Sunday',
      body: 'Everything is cooked fresh for Sunday, with at least two kinds of salad or sides on every menu.',
    },
  ];
  return (
    <section id="about" className="px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 md:grid-cols-[5fr_6fr] md:gap-16">
          <div className="reveal reveal-zoom relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-3xl border border-gold/40" aria-hidden="true" />
            <img
              src={kitchen}
              alt="Grilled corn, potatoes and marinated meat on the stove mid-cook"
              width={800}
              height={1067}
              loading="lazy"
              decoding="async"
              className="relative aspect-4/5 w-full rounded-3xl object-cover"
            />
          </div>
          <div>
            <Heading num="01" eyebrow="About">
              Made with love in {site.city}
            </Heading>
            <div className="mt-8 space-y-4 text-lg text-muted">
              <p className="reveal" style={delay(1)}>
                {site.name} is my home cooking business in {site.city}. I make the kind of food people come back for:
                hearty, saucy, full of flavour, and never boring.
              </p>
              <p className="reveal" style={delay(2)}>
                My menus travel. {cuisines.join(', ')} flavours sit side by side, mixed the way they naturally go
                together rather than forced into one theme.
              </p>
            </div>
            <h3 className="reveal mt-8 font-serif text-2xl font-semibold text-gold-light" style={delay(3)}>
              How it's cooked
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {howItsCooked.map((h, i) => (
                <li key={h} className="reveal reveal-left flex gap-3" style={delay(i + 4)}>
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 grid gap-5 sm:grid-cols-3">
          {points.map((p, i) => (
            <div key={p.title} className="reveal card rounded-2xl border border-line bg-coal p-7" style={delay(i * 1.5)}>
              <span className="font-serif text-5xl text-gold/30" aria-hidden="true">
                0{i + 1}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-gold-light">{p.title}</h3>
              <p className="mt-2 text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── 02 Menu: cream "printed menu card" ───────────── */

function MenuCard() {
  return (
    <section className="paper px-5 py-24 text-ink sm:py-32">
      <div className="reveal reveal-zoom menu-card mx-auto max-w-3xl rounded-sm px-6 py-14 text-center sm:px-14">
        <img src={logo} alt="" width={72} height={72} loading="lazy" className="mx-auto h-18 w-18 rounded-full" />
        <p className="eyebrow mt-6 text-[#8a6d22]!">
          <span className="opacity-60">02</span> <span aria-hidden="true">—</span> The menu
        </p>
        <h2 className="mt-2 font-serif text-5xl font-semibold sm:text-6xl">Favourites people ask for</h2>
        <p className="mt-3 font-serif text-xl italic text-[#6b5a3a]">The dishes that keep coming back</p>
        <div className="ornament my-10" aria-hidden="true">
          ✦
        </div>
        <ul className="space-y-7">
          {favourites.map((f, i) => (
            <li key={f.name} className="reveal fav" style={delay(i)}>
              <p className="font-serif text-3xl font-semibold">{f.name}</p>
              <p className="mt-0.5 text-[#5e5446]">{f.note}</p>
            </li>
          ))}
        </ul>
        <div className="ornament my-10" aria-hidden="true">
          ✦
        </div>
        <p className="font-serif text-lg italic text-[#5e5446]">{site.allergenNote}</p>
      </div>
    </section>
  );
}

/* ───────────── 03 Gallery: editorial photo wall, dark ───────────── */

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading num="03" eyebrow="From the kitchen">
            Fresh off the stove
          </Heading>
          <p className="reveal max-w-xs text-muted" style={delay(2)}>
            Real plates from real Sundays. Tap any photo to see it up close.
          </p>
        </div>
        <div className="mt-12 columns-2 gap-3 sm:gap-4 md:columns-3">
          {photos.map((p, i) => (
            <figure key={p.src} className="reveal reveal-zoom mb-3 break-inside-avoid sm:mb-4" style={delay(i % 3)}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View photo: ${p.alt}`}
                className="photo block w-full overflow-hidden rounded-xl"
              >
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" className="w-full" />
                <span className="photo-caption">{p.alt}</span>
              </button>
            </figure>
          ))}
        </div>
        <p className="reveal mt-10 text-center">
          <InstagramButton />
        </p>
      </div>
      <Lightbox photos={photos} index={open} onChange={setOpen} />
    </section>
  );
}

/* ───────────── 04 Meal prep: gold timeline + price list ───────────── */

function MealPrep() {
  return (
    <section id="meal-prep" className="glow-panel relative overflow-hidden bg-coal px-5 py-24 sm:py-32">
      <div className="relative mx-auto max-w-6xl">
        <PausedBadge />
        <div className="mt-5">
          <Heading num="04" eyebrow="Weekly meal prep">
            How weekly meal prep works
          </Heading>
        </div>
        <p className="reveal mt-6 max-w-2xl text-lg text-muted" style={delay(1)}>
          Each week there's a themed menu of 3 dishes, and you order as many meals as you like. Meal prep is taking a
          break and returns in {site.returnYear}. Here's how it works when it's back.
        </p>

        <ol className="timeline relative mt-16 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {mealPrepSteps.map((s, i) => (
            <li key={s.when} className="reveal relative pl-16 sm:pl-0 sm:pt-20" style={delay(i * 2)}>
              <span className="step-num absolute top-0 left-0 flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-coal font-serif text-2xl text-gold-light sm:h-14 sm:w-14">
                {i + 1}
              </span>
              <p className="font-serif text-2xl font-semibold text-cream">{s.when}</p>
              <p className="mt-1 text-muted">{s.what}</p>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-12 md:grid-cols-[3fr_2fr]">
          <div className="reveal">
            <h3 className="font-serif text-3xl font-semibold text-gold-light">Pricing</h3>
            <p className="text-sm text-muted">CAD, per meal</p>
            <dl className="mt-6 space-y-4">
              {prices.map((p) => (
                <div key={p.label} className="price-row flex items-baseline gap-3">
                  <dt className="text-cream">{p.label}</dt>
                  <span className="leader flex-1" aria-hidden="true" />
                  <dd className="shrink-0 font-serif text-2xl font-semibold text-gold-light">{p.price}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="reveal space-y-4 rounded-2xl border border-line bg-ink/60 p-7 text-muted" style={delay(2)}>
            <h3 className="font-serif text-2xl font-semibold text-gold-light">Good to know</h3>
            <p>
              <strong className="text-cream">Payment:</strong> {site.payment}. E-transfer details are sent with your
              order confirmation.
            </p>
            <p>
              <strong className="text-cream">Allergens:</strong> {site.allergenNote}
            </p>
            <p>Menus are posted on Instagram, so follow along to see what's cooking when meal prep returns.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── 05 Catering: full-bleed photo ───────────── */

function Catering() {
  return (
    <section id="catering" className="catering relative isolate overflow-hidden px-5 py-32 sm:py-44">
      <img
        src={cateringBg}
        alt=""
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        className="catering-bg absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-ink via-ink/75 to-ink" aria-hidden="true" />
      <div className="mx-auto max-w-3xl text-center">
        <PausedBadge />
        <div className="mt-5">
          <Heading num="05" eyebrow="Catering and events" center>
            Cooking for a crowd
          </Heading>
        </div>
        <p className="reveal mx-auto mt-6 max-w-xl text-lg text-cream/85" style={delay(1)}>
          I cook for events such as Sunset &amp; Shisanyama, plus platters like the meat platter. Catering is paused
          alongside meal prep and returns in {site.returnYear}.
        </p>
      </div>
    </section>
  );
}

/* ───────────── 06 Contact: big centred sign-off ───────────── */

function Contact() {
  return (
    <section id="contact" className="contact-glow relative overflow-hidden px-5 py-28 text-center sm:py-36">
      <div className="relative mx-auto max-w-3xl">
        <p className="reveal eyebrow">
          <span className="opacity-60">06</span> <span aria-hidden="true">—</span> Contact
        </p>
        <h2 className="reveal mt-4 font-serif text-6xl font-semibold sm:text-8xl" style={delay(1)}>
          Say <em className="shimmer-text">hello.</em>
        </h2>
        <p className="reveal mx-auto mt-6 max-w-md text-lg text-muted" style={delay(2)}>
          Questions about the food or plans for {site.returnYear}? Message me on Instagram, or call or text.
        </p>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-3" style={delay(3)}>
          <InstagramButton className="btn btn-primary" />
          <a href={site.phoneHref} className="btn btn-outline">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 text-center text-sm text-muted">
      <img src={logo} alt="" width={56} height={56} loading="lazy" className="mx-auto h-14 w-14 rounded-full" />
      <p className="mt-3 font-serif text-lg text-gold-light">{site.tagline}</p>
      <p className="mt-1">
        {site.name} · {site.city}, {site.region}
      </p>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <div id="top">
      <Notice />
      <Header />
      <main>
        <Hero />
        <PhotoRibbon />
        <About />
        <div id="food">
          <MenuCard />
          <Gallery />
        </div>
        <MealPrep />
        <Catering />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
