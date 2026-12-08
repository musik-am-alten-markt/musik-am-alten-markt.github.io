export type Lang = "de" | "en";

export const translations = {
  de: {
    nav: { contact: "Kontakt" },
    hero: {
      eyebrow: "Landstuhl, Deutschland",
      title_a: "Fachgeschäft für",
      title_b: "Musikinstrumente",
      cta: "Kontakt aufnehmen",
    },
    intro: {
      eyebrow: "Unsere Philosophie",
      body: "„Musik aus Leidenschaft.“ Seit Jahren begleiten wir Musikerinnen und Musiker in Landstuhl und Umgebung – mit ehrlicher Beratung, viel Fachwissen und immer einem offenen Ohr für die Kleinsten. Hier finden Sie nicht nur ein Instrument, sondern Ihre Stimme.",
    },
    about: {
      eyebrow: "Musik am Alten Markt",
      title: "Unsere Leidenschaft für Musik ist das Herzstück unseres Geschäfts.",
      body: "Wir verbinden Fachwissen, individuelle Beratung und einen herzlichen Service, der sich an Ihren Wünschen orientiert. Ob Anfänger oder Profi, Kind oder Erwachsener – wir nehmen uns Zeit für Sie und Ihre musikalischen Bedürfnisse.",
      offer_eyebrow: "Unser Angebot",
      offer: [
        { title: "Instrumente & Zubehör", body: "Von Klavieren und Keyboards über Gitarren, Bass und Percussion bis hin zu Kinder- und Frühmusikinstrumenten – bei uns finden Sie alles, was das Musikerherz begehrt." },
        { title: "Reparatur & Service", body: "Ihr Instrument braucht Pflege oder eine Reparatur? Unser erfahrenes Team sorgt dafür, dass es wieder in Topform kommt." },
        { title: "Musikunterricht", body: "Qualifizierter Unterricht für jedes Alter und Niveau – von Klassik bis Rock/Pop, ob Klavier, Gitarre oder Schlagzeug." },
      ],
      outro: "Besuchen Sie uns und lassen Sie sich inspirieren – wir freuen uns darauf, Sie kennenzulernen!",
    },
    team: {
      eyebrow: "Inhaber",
      name: "Heiko Barsnick",
      role: "Geschäftsführer & Musiklehrer für Klavier und Keyboard",
      body: "Mit seiner fundierten Ausbildung und langjährigen Erfahrung im Musikunterricht begeistert Heiko Schüler aller Altersgruppen. Er legt großen Wert auf individuelle Förderung und schafft es, seine Leidenschaft für die Musik auf seine Schüler zu übertragen.",
      cta: "Heiko kontaktieren",
      subject: "Anfrage über die Website",
      schools_title: "Unterricht & Schulkooperationen",
      schools_body: "Ob individueller Einzelunterricht, motivierende Kleingruppen oder gemeinsame Projekte direkt an Schulen und Kitas – Heiko bietet maßgeschneiderte Unterrichtskonzepte für jedes Alter und jedes Lernziel.",
      schools_tags: ["Einzelunterricht", "Gruppenunterricht", "Schulen & Kitas"],
    },

    values: [
      { title: "Herzlich", body: "Wer hereinkommt, wird wie ein guter Bekannter empfangen." },
      { title: "Fachkundig", body: "Jahrzehntelange Erfahrung mit Instrumenten aller Art." },
      { title: "Kinderfreundlich", body: "Geduldige Beratung für die ersten musikalischen Schritte." },
    ],
    services: {
      eyebrow: "Wir bieten",
      lessons_cta: "Unterricht anfragen",
      lessons_subject: "Anfrage Musikunterricht",
      items: [
        { title: "Musikinstrumente", body: "Eine handverlesene Auswahl an Instrumenten und Zubehör für jedes Niveau." },
        { title: "Gitarre & Bass", body: "Vom Einsteigermodell bis zum Profi-Equipment für Bühne und Studio." },
        { title: "Keyboard & Klavier", body: "Digitalpianos, Keyboards und Synthesizer der führenden Marken." },
        { title: "Musikalische Früherziehung", body: "Orff-Instrumente, Glockenspiele und kindgerechtes Zubehör für die ersten musikalischen Schritte." },
        { title: "Reparatur & Wartung", body: "Fachmännische Pflege und Reparatur in unserer eigenen Werkstatt." },
        { title: "Musikunterricht", body: "Qualifizierter Unterricht für jedes Alter und Niveau – von Klassik bis Rock/Pop, ob Klavier, Gitarre oder Schlagzeug." },
      ],
    },
    testimonials: {
      eyebrow: "Kundenstimmen",
      items: [
        { quote: "Hervorragende Beratung und eine wunderbare Atmosphäre. Man nimmt sich hier noch Zeit für den Kunden.", who: "Thomas M." },
        { quote: "Meine erste Gitarre habe ich hier gekauft – Jahre später komme ich immer noch für jede Saite zurück.", who: "Sarah K." },
        { quote: "Die Werkstatt ist Gold wert. Meine Klarinette spielt sich nach der Überholung wie am ersten Tag.", who: "Andreas W." },
      ],
    },
    contact: {
      title: "Komm vorbei",
      address_label: "Anschrift",
      phone_label: "Telefon",
      hours_label: "Öffnungszeiten",
      hours: [
        { day: "Mo – Fr", time: "14:00 – 18:00" },
        { day: "Samstag", time: "10:00 – 13:00" },
      ],
      parking: "Kostenlose Parkplätze direkt am Markt.",
    },
    footer: {
      imprint: "Impressum",
      privacy: "Datenschutz",
    },
  },
  en: {
    nav: { contact: "Contact" },
    hero: {
      eyebrow: "Landstuhl, Germany",
      title_a: "Your store for",
      title_b: "musical instruments",
      cta: "Get in touch",
    },
    intro: {
      eyebrow: "Our philosophy",
      body: "“Music out of passion.” For years we have been the trusted address for musicians in Landstuhl and the region – with honest advice, deep expertise, and an open ear for the youngest players. Here you won't just find an instrument, you'll find your voice.",
    },
    about: {
      eyebrow: "Musik am Alten Markt",
      title: "Our passion for music is the heart of our business.",
      body: "We combine expertise, personal advice and warm service tailored to your wishes. Whether you're a beginner or a pro, a child or an adult – we take the time for you and your musical needs.",
      offer_eyebrow: "What we offer",
      offer: [
        { title: "Instruments & Accessories", body: "From pianos and keyboards to guitars, bass and percussion, all the way to instruments for children and early music education – we have everything a musician could wish for." },
        { title: "Repair & Service", body: "Does your instrument need care or a repair? Our experienced team makes sure it's back in top form." },
        { title: "Music lessons", body: "Qualified lessons for every age and level – from classical to rock/pop, on piano, guitar or drums." },
      ],
      outro: "Come visit us and find your inspiration – we look forward to meeting you!",
    },
    team: {
      eyebrow: "Owner",
      name: "Heiko Barsnick",
      role: "Owner & music teacher for piano and keyboard",
      body: "With his solid training and many years of teaching experience, Heiko inspires students of all ages. He places great value on individual support and has a gift for passing his passion for music on to his students.",
      cta: "Contact Heiko",
      subject: "Enquiry from the website",
      schools_title: "Lessons & School Partnerships",
      schools_body: "Whether 1-on-1 private lessons, engaging small groups or music projects directly in schools and kindergartens – Heiko offers tailored teaching concepts for every age and goal.",
      schools_tags: ["Private lessons", "Group classes", "Schools & kindergartens"],
    },

    values: [
      { title: "Welcoming", body: "Walk in and you're treated like an old friend." },
      { title: "Expert", body: "Decades of experience with instruments of every kind." },
      { title: "Kid-friendly", body: "Patient guidance for those very first musical steps." },
    ],
    services: {
      eyebrow: "What we offer",
      lessons_cta: "Request lessons",
      lessons_subject: "Music lessons enquiry",
      items: [
        { title: "Instruments", body: "A hand-picked selection of instruments and accessories for every level." },
        { title: "Guitar & Bass", body: "From beginner models to pro stage and studio equipment." },
        { title: "Keyboard & Piano", body: "Digital pianos, keyboards and synthesizers from leading brands." },
        { title: "Early Music Education", body: "Orff instruments, glockenspiels and child-friendly accessories for the very first musical steps." },
        { title: "Repair & Service", body: "Expert maintenance and repair in our own in-house workshop." },
        { title: "Music lessons", body: "Qualified lessons for every age and level – from classical to rock/pop, on piano, guitar or drums." },
      ],
    },
    testimonials: {
      eyebrow: "Customer voices",
      items: [
        { quote: "Outstanding advice and a wonderful atmosphere. They still take the time for every customer.", who: "Thomas M." },
        { quote: "I bought my first guitar here – years later I still come back for every set of strings.", who: "Sarah K." },
        { quote: "Their workshop is worth its weight in gold. My clarinet plays like new after their overhaul.", who: "Andreas W." },
      ],
    },
    contact: {
      title: "Come by",
      address_label: "Address",
      phone_label: "Phone",
      hours_label: "Opening hours",
      hours: [
        { day: "Mon – Fri", time: "2:00 – 6:00 pm" },
        { day: "Saturday", time: "10:00 am – 1:00 pm" },
      ],
      parking: "Free parking directly at the market square.",
    },
    footer: {
      imprint: "Imprint",
      privacy: "Privacy",
    },
  },
} as const;
