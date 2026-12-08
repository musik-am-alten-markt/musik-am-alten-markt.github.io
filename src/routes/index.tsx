import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import logoGradient from "@/assets/logo-gradient.svg";
import logoWhite from "@/assets/logo-white.svg";
import heroMusic from "@/assets/hero-music.png";
import heikoPortrait from "@/assets/heiko-barsnick.jpg";
import { translations, type Lang } from "@/lib/translations";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Musik Am Alten Markt – Fachgeschäft für Musikinstrumente in Landstuhl" },
      {
        name: "description",
        content:
          "Musik Am Alten Markt in Landstuhl: Gitarren, Keyboards, Schlagzeug, Zubehör und eigene Reparaturwerkstatt. Hauptstraße 21, 66849 Landstuhl.",
      },
      { property: "og:title", content: "Musik Am Alten Markt – Landstuhl" },
      {
        property: "og:description",
        content: "Fachgeschäft für Musikinstrumente mit eigener Reparaturwerkstatt im Herzen von Landstuhl.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MusicStore",
          name: "Musik Am Alten Markt",
          image: `${SITE_URL}${logoGradient}`,
          telephone: "+49 6371 63251",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Hauptstraße 21",
            postalCode: "66849",
            addressLocality: "Landstuhl",
            addressCountry: "DE",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "14:00",
              closes: "18:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Saturday",
              opens: "10:00",
              closes: "13:00",
            },
          ],
          url: `${SITE_URL}/`,
        }),
      },
    ],
  }),
  component: Index,
});

const BRAND_GRADIENT =
  "linear-gradient(135deg, var(--brand-magenta) 0%, var(--brand-purple) 45%, var(--brand-teal) 80%, var(--brand-gold) 100%)";

const cardAccents = [
  "var(--brand-magenta)",
  "var(--brand-purple)",
  "var(--brand-gold)",
  "var(--brand-teal)",
  "var(--brand-magenta)",
  "var(--brand-purple)",
] as const;

const EMAIL = "hallo@musik-am-alten-markt.de";

function Index() {
  const [lang, setLang] = useState<Lang>("de");
  const t = translations[lang];

  return (
    <div className="bg-background text-foreground font-sans selection:bg-[var(--brand-gold)]/30 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img src={logoGradient} alt="Musik Am Alten Markt logo" className="h-10 w-auto" width={40} height={40} />
            <span className="font-serif italic text-xl tracking-tight hidden sm:inline">
              Musik Am Alten Markt
            </span>
          </a>
          <div className="flex items-center gap-6 md:gap-8">
            <div className="flex gap-3 text-xs font-mono uppercase tracking-widest" role="group" aria-label="Language">
              <button
                onClick={() => setLang("de")}
                aria-pressed={lang === "de"}
                className={`transition-colors ${lang === "de" ? "text-foreground" : "text-foreground/40 hover:text-[var(--brand-magenta)]"}`}
              >
                DE
              </button>
              <span className="text-foreground/20">/</span>
              <button
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
                className={`transition-colors ${lang === "en" ? "text-foreground" : "text-foreground/40 hover:text-[var(--brand-magenta)]"}`}
              >
                EN
              </button>
            </div>
            <a
              href="#contact"
              className="bg-[var(--brand-berry)] text-background px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[var(--brand-magenta)] transition-colors"
            >
              {t.nav.contact}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="relative w-full h-[80vh] min-h-[600px] max-h-[900px]">
          <img
            src={heroMusic}
            alt="Farbenfrohe Explosion aus Klavier, Kopfh\u00f6rern und Musiknoten"
            className="absolute inset-0 w-full h-full object-cover animate-hero-breathe"
            width={1920}
            height={1080}
            loading="eager"
            fetchPriority="high"
          />
          {/* Readability overlay */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10"
          />
          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end">
            <div className="max-w-7xl mx-auto w-full px-6 pb-16 md:pb-24">
              <div className="inline-block px-4 py-1.5 rounded-full border border-white/30 text-white/90 text-xs font-mono mb-8 uppercase tracking-widest backdrop-blur-sm">
                {t.hero.eyebrow}
              </div>
              <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif italic text-balance leading-[0.95] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)] max-w-6xl">
                {t.hero.title_a}{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: BRAND_GRADIENT }}
                >
                  {t.hero.title_b}
                </span>
                .
              </h1>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 mt-10 text-sm font-medium text-white border-b border-white/40 hover:border-[var(--brand-gold)] hover:text-[var(--brand-gold)] transition-colors pb-1"
              >
                {t.hero.cta} →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="px-6 py-24 bg-white/50 border-y border-border">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[var(--brand-magenta)] mb-6">
            {t.intro.eyebrow}
          </h2>
          <p className="text-2xl sm:text-3xl font-serif italic text-pretty leading-relaxed">
            {t.intro.body}
          </p>
        </div>
      </section>

      {/* Values strip */}
      <section className="px-6 py-20 border-b border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {t.values.map((v, i) => {
            const accent = ["var(--brand-magenta)", "var(--brand-purple)", "var(--brand-teal)"][i];
            return (
              <div key={v.title} className="flex gap-5 items-start">
                <span
                  aria-hidden
                  className="mt-2 h-px w-10 flex-shrink-0"
                  style={{ background: accent }}
                />
                <div>
                  <h3 className="font-serif italic text-2xl mb-2" style={{ color: accent }}>
                    {v.title}
                  </h3>
                  <p className="text-sm text-foreground/65 leading-relaxed">{v.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Heiko Barsnick */}
      <section
        className="px-6 py-32 border-b border-border relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in oklab, var(--brand-magenta) 14%, white) 0%, color-mix(in oklab, var(--brand-gold) 18%, white) 45%, color-mix(in oklab, var(--brand-teal) 16%, white) 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="relative size-56 sm:size-64 md:size-72 overflow-hidden rounded-full ring-1 ring-border shadow-2xl shadow-[var(--brand-purple)]/15">
                <img
                  src={heikoPortrait}
                  alt="Portrait von Heiko Barsnick am Synthesizer"
                  className="w-full h-full object-cover grayscale"
                  width={1024}
                  height={1024}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:col-span-8">
              <span className="text-xs font-mono uppercase tracking-widest text-[var(--brand-gold)] mb-6 block">
                {t.team.eyebrow}
              </span>
              <blockquote className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-balance leading-[1.1] mb-8">
                „{t.about.title}“
              </blockquote>
              <h3 className="text-2xl sm:text-3xl font-serif italic mb-2">
                {t.team.name}
              </h3>
              <p className="text-sm font-mono uppercase tracking-widest text-foreground/50 mb-8">
                {t.team.role}
              </p>
              <p className="text-base md:text-lg text-foreground/70 leading-relaxed max-w-2xl">
                {t.team.body}
              </p>
              <div className="mt-10 max-w-2xl rounded-3xl border border-border bg-background/70 backdrop-blur-sm p-6 md:p-8 shadow-lg shadow-[var(--brand-purple)]/10">
                <h4 className="font-serif italic text-2xl mb-3 text-[var(--brand-berry)]">
                  {t.team.schools_title}
                </h4>
                <p className="text-sm md:text-base text-foreground/70 leading-relaxed mb-5">
                  {t.team.schools_body}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {t.team.schools_tags.map((tag, i) => (
                    <li
                      key={tag}
                      className="px-4 py-1.5 rounded-full text-xs font-medium text-background"
                      style={{ background: ["var(--brand-magenta)", "var(--brand-purple)", "var(--brand-teal)"][i] }}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.team.subject)}`}
                className="inline-flex items-center gap-2 mt-10 bg-[var(--brand-berry)] text-background px-7 py-3.5 rounded-full text-sm font-medium hover:bg-[var(--brand-magenta)] transition-colors"
              >
                {t.team.cta} <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>







      {/* Services */}
      <section className="px-6 py-32 max-w-7xl mx-auto">
        <h2 className="text-xs font-mono uppercase tracking-widest text-foreground/40 mb-10">
          {t.services.eyebrow}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {t.services.items.map((item, i) => {
            const isLessons = i === t.services.items.length - 1;
            return (
              <article
                key={i}
                className={`group p-10 md:p-12 rounded-3xl border transition-all duration-500 hover:-translate-y-1 hover:shadow-xl flex flex-col ${
                  isLessons
                    ? "border-transparent text-background shadow-xl"
                    : "border-border bg-card"
                }`}
                style={isLessons ? { background: "var(--brand-berry)" } : undefined}
              >
                <span
                  className="block font-mono text-sm mb-16"
                  style={{ color: isLessons ? "var(--brand-gold)" : cardAccents[i] }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-3xl md:text-4xl font-serif italic mb-6 leading-tight">{item.title}</h3>
                <p
                  className={`text-base md:text-lg leading-relaxed ${
                    isLessons ? "text-background/80" : "text-foreground/65"
                  }`}
                >
                  {item.body}
                </p>
                {isLessons && (
                  <a
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.services.lessons_subject)}`}
                    className="mt-8 inline-flex items-center gap-2 self-start bg-[var(--brand-gold)] text-[var(--brand-berry)] px-6 py-3 rounded-full text-sm font-medium hover:bg-background transition-colors"
                  >
                    {t.services.lessons_cta} →
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-24 bg-[var(--brand-berry)] text-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xs font-mono uppercase tracking-widest text-background/40 mb-12">
            {t.testimonials.eyebrow}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {t.testimonials.items.map((q, i) => {
              const accent = [
                "var(--brand-gold)",
                "var(--brand-teal)",
                "var(--brand-magenta)",
              ][i];
              return (
                <blockquote key={i}>
                  <p className="text-lg font-serif italic mb-6 leading-snug text-pretty">„{q.quote}“</p>
                  <footer className="text-xs font-mono uppercase tracking-widest" style={{ color: accent }}>
                    — {q.who}
                  </footer>
                </blockquote>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & Map */}
      <section id="contact" className="px-6 py-32 max-w-7xl mx-auto scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-12">
            <h2 className="text-4xl sm:text-5xl font-serif italic text-balance">{t.contact.title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-foreground/40 mb-3">
                  {t.contact.address_label}
                </h4>
                <p className="text-lg">
                  Hauptstraße 21
                  <br />
                  66849 Landstuhl
                </p>
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-foreground/40 mb-3">
                  {t.contact.phone_label}
                </h4>
                <p className="text-lg">
                  <a href="tel:+49637163251" className="hover:text-[var(--brand-magenta)] transition-colors">
                    06371 63251
                  </a>
                </p>
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-foreground/40 mb-3">
                  E-Mail
                </h4>
                <p className="text-lg">
                  <a href="mailto:hallo@musik-am-alten-markt.de" className="hover:text-[var(--brand-magenta)] transition-colors break-all">
                    hallo@musik-am-alten-markt.de
                  </a>
                </p>
              </div>
              <div className="sm:col-span-2">
                <h4 className="text-xs font-mono uppercase tracking-widest text-foreground/40 mb-3">
                  {t.contact.hours_label}
                </h4>
                {t.contact.hours.map((row) => (
                  <div key={row.day} className="flex justify-between max-w-xs border-b border-border py-2">
                    <span>{row.day}</span>
                    <span className="font-mono text-sm">{row.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="w-full aspect-square rounded-3xl overflow-hidden ring-1 ring-border bg-muted">
              <iframe
                title="Karte: Musik Am Alten Markt, Hauptstraße 21, 66849 Landstuhl"
                src="https://www.google.com/maps?q=Hauptstra%C3%9Fe+21,+66849+Landstuhl&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 p-6 sm:p-8 bg-card rounded-2xl shadow-2xl border border-border max-w-xs">
              <p className="text-sm italic font-serif">{t.contact.parking}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-border" style={{ background: "var(--brand-berry)" }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <img src={logoWhite} alt="" className="h-7 w-auto" width={28} height={28} aria-hidden />
            <span className="font-serif italic text-sm text-background">Musik Am Alten Markt</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-[10px] font-mono uppercase tracking-widest text-background/50">
            <Link to="/impressum" className="hover:text-[var(--brand-gold)] transition-colors">{t.footer.imprint}</Link>
            <Link to="/datenschutz" className="hover:text-[var(--brand-gold)] transition-colors">{t.footer.privacy}</Link>
            <span>© {new Date().getFullYear()} Musik Am Alten Markt</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
