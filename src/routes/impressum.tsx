import { createFileRoute, Link } from "@tanstack/react-router";
import logoGradient from "@/assets/logo-gradient.svg";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum & AGB – Musik Am Alten Markt" },
      { name: "description", content: "Impressum und Allgemeine Geschäftsbedingungen von Musik Am Alten Markt, Landstuhl." },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/impressum` }],
  }),
  component: Impressum,
});

function Impressum() {
  return (
    <div className="bg-background text-foreground font-sans antialiased min-h-screen">
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoGradient} alt="Musik Am Alten Markt logo" className="h-10 w-auto" width={40} height={40} />
            <span className="font-serif italic text-xl tracking-tight hidden sm:inline">
              Musik Am Alten Markt
            </span>
          </Link>
          <Link
            to="/"
            className="text-sm font-mono uppercase tracking-widest text-foreground/60 hover:text-[var(--brand-magenta)] transition-colors"
          >
            ← Zurück
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-24">
        <span className="text-xs font-mono uppercase tracking-widest text-[var(--brand-magenta)] mb-6 block">
          Rechtliches
        </span>
        <h1 className="text-5xl sm:text-6xl font-serif italic text-balance mb-12 leading-[1.05]">
          Impressum & AGB
        </h1>

        <div className="space-y-10 text-foreground/80 leading-relaxed text-base md:text-lg">
          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Impressum</h2>
            <p>
              Musik am Alten Markt<br />
              Geschäftsführer: Heiko Barsnick<br />
              Hauptstraße 21, 66849 Landstuhl
            </p>
            <p className="mt-3">
              E-Mail: <a href="mailto:hallo@musik-am-alten-markt.de" className="underline">hallo@musik-am-alten-markt.de</a><br />
              Telefon: 06371 63251
            </p>
            <p className="mt-3">
              USt-IdNr.: DE 194990375<br />
              Eingetragen im Gesellschaftsregister des Amtsgerichts Landstuhl, GsR 12v 15
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Geltungsbereich</h2>
            <p>
              Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für die Nutzung der Website
              www.musik-am-alten-markt.de und der darauf angebotenen Dienstleistungen. Mit der Nutzung unserer
              Website akzeptieren Sie diese AGB.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Leistungen</h2>
            <p>
              Auf unserer Website bieten wir Informationen zu unserem Sortiment, unseren Dienstleistungen
              (z. B. Musikunterricht, Reparaturen) sowie die Möglichkeit, Kontakt mit uns aufzunehmen oder
              Beratungen zu vereinbaren. Ein Kauf oder eine direkte Bestellung über die Website ist nicht möglich.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Haftung</h2>
            <p>
              Wir bemühen uns, die auf der Website bereitgestellten Informationen korrekt und aktuell zu halten.
              Für die Richtigkeit, Vollständigkeit und Aktualität übernehmen wir jedoch keine Haftung. Wir haften
              nicht für direkte oder indirekte Schäden, die durch die Nutzung der Website entstehen, es sei denn,
              es liegt grobe Fahrlässigkeit oder Vorsatz vor.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Urheberrecht</h2>
            <p>
              Alle Inhalte der Website, einschließlich Texte, Bilder, Logos und Designs, sind urheberrechtlich
              geschützt. Eine Verwendung dieser Inhalte ist ohne ausdrückliche schriftliche Zustimmung von Musik
              am Alten Markt nicht gestattet.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Datenschutz</h2>
            <p>
              Die Verarbeitung personenbezogener Daten erfolgt gemäß unserer{" "}
              <Link to="/datenschutz" className="underline hover:text-[var(--brand-magenta)] transition-colors">
                Datenschutzerklärung
              </Link>
              , die auf der Website einsehbar ist. Wir respektieren Ihre Privatsphäre und schützen Ihre Daten
              gemäß den gesetzlichen Bestimmungen.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Links zu externen Websites</h2>
            <p>
              Unsere Website kann Links zu externen Websites enthalten. Wir haben keinen Einfluss auf die Inhalte
              dieser Seiten und übernehmen keine Verantwortung für die Richtigkeit oder Rechtmäßigkeit der
              Inhalte auf diesen Websites.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Anwendbares Recht und Gerichtsstand</h2>
            <p>
              Es gilt deutsches Recht. Für Streitigkeiten aus der Nutzung der Website ist, sofern gesetzlich
              zulässig, der Gerichtsstand Landstuhl zuständig.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Salvatorische Klausel</h2>
            <p>
              Sollte eine Bestimmung dieser AGB unwirksam oder undurchsetzbar sein, bleibt die Wirksamkeit der
              übrigen Bestimmungen unberührt.
            </p>
          </section>
        </div>
      </main>

      <footer className="px-6 py-12 border-t border-border" style={{ background: "var(--brand-berry)" }}>
        <div className="max-w-7xl mx-auto text-center text-[10px] font-mono uppercase tracking-widest text-background/50">
          © {new Date().getFullYear()} Musik Am Alten Markt
        </div>
      </footer>
    </div>
  );
}
