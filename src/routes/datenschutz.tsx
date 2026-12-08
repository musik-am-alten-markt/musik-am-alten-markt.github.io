import { createFileRoute, Link } from "@tanstack/react-router";
import logoGradient from "@/assets/logo-gradient.svg";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutz – Musik Am Alten Markt" },
      { name: "description", content: "Datenschutzerklärung von Musik Am Alten Markt, Landstuhl." },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/datenschutz` }],
  }),
  component: Datenschutz,
});

function Datenschutz() {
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
          Datenschutzerklärung
        </h1>

        <div className="space-y-10 text-foreground/80 leading-relaxed text-base md:text-lg">
          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Verantwortliche Stelle</h2>
            <p>Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:</p>
            <p className="mt-3">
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
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Erhebung und Verarbeitung personenbezogener Daten</h2>
            <p>
              Wir erheben und verarbeiten personenbezogene Daten nur, wenn dies im Rahmen der Nutzung unserer
              Website erforderlich ist. Dies betrifft insbesondere die folgenden Daten:
            </p>
            <p className="mt-3">
              <strong className="text-foreground">Kontaktanfragen:</strong> Bei einer Anfrage über unser
              Kontaktformular oder per E-Mail speichern wir Ihre angegebenen Daten (z. B. Name, E-Mail-Adresse,
              Telefonnummer) zur Bearbeitung Ihrer Anfrage.
            </p>
            <p className="mt-3">
              <strong className="text-foreground">Vertragliche Leistungen:</strong> Wenn Sie bei uns ein
              Musikinstrument oder einen Service erwerben, verarbeiten wir die dafür notwendigen Daten wie Name,
              Adresse und Zahlungsinformationen.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Nutzung der Daten</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Bearbeitung Ihrer Anfragen und Bestellungen</li>
              <li>Kommunikation mit Ihnen bezüglich unserer Produkte und Dienstleistungen</li>
              <li>Verbesserung unserer Angebote und Dienstleistungen</li>
              <li>Erfüllung gesetzlicher Verpflichtungen</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Verkauf über Kleinanzeigen</h2>
            <p>
              Wir bieten Produkte (insbesondere Musikinstrumente) auch über die Plattform Kleinanzeigen
              (kleinanzeigen.de, betrieben von der Kleinanzeigen GmbH, Albert-Einstein-Ring 2–6, 14532
              Kleinmachnow) an. Wenn Sie uns über Kleinanzeigen kontaktieren oder dort einen Artikel erwerben,
              verarbeiten wir die uns übermittelten Daten (z. B. Nutzername, Name, Nachrichteninhalte, Liefer-
              und Zahlungsdaten) zur Bearbeitung Ihrer Anfrage sowie zur Abwicklung des Kaufvertrags
              (Art. 6 Abs. 1 lit. b DSGVO).
            </p>
            <p className="mt-3">
              Für die Datenverarbeitung durch die Plattform selbst ist die Kleinanzeigen GmbH verantwortlich.
              Näheres entnehmen Sie bitte der Datenschutzerklärung von Kleinanzeigen unter{" "}
              <a href="https://www.kleinanzeigen.de/datenschutzerklaerung.html" target="_blank" rel="noopener noreferrer" className="underline">
                kleinanzeigen.de/datenschutzerklaerung.html
              </a>
              . Ihre Daten speichern wir, solange dies zur Vertragsabwicklung erforderlich ist bzw. gesetzliche
              Aufbewahrungsfristen bestehen.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Weitergabe von Daten</h2>
            <p>
              Eine Weitergabe Ihrer personenbezogenen Daten an Dritte erfolgt nur, wenn dies zur Erfüllung eines
              Vertrages notwendig ist oder wenn wir gesetzlich dazu verpflichtet sind. Beispielsweise können wir
              Daten an Zahlungsdienstleister weitergeben, um Zahlungen abzuwickeln.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Cookies</h2>
            <p>
              Unsere Website verwendet Cookies, um die Benutzererfahrung zu verbessern. Cookies sind kleine
              Textdateien, die auf Ihrem Endgerät gespeichert werden. Sie ermöglichen es uns, die Nutzung unserer
              Website zu analysieren und Ihnen personalisierte Inhalte bereitzustellen. Sie können die Verwendung
              von Cookies in den Einstellungen Ihres Browsers deaktivieren, was jedoch die Funktionalität der
              Website einschränken kann.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Ihre Rechte</h2>
            <p>
              Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung der
              Verarbeitung Ihrer personenbezogenen Daten sowie das Recht auf Datenübertragbarkeit und Widerspruch.
              Bitte wenden Sie sich hierzu an die oben genannte Kontaktadresse.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Änderungen der Datenschutzerklärung</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf zu ändern, um sie an geänderte
              gesetzliche Vorschriften oder neue Dienste anzupassen. Die aktuelle Version wird auf unserer Website
              veröffentlicht.
            </p>
          </section>

          <section>
            <h2 className="font-serif italic text-2xl text-foreground mb-3">Kontakt</h2>
            <p>
              Bei Fragen zum Datenschutz erreichen Sie uns unter den oben angegebenen Kontaktdaten.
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
