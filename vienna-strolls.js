import { useState } from "react";

export default function Home() {
  const [lang, setLang] = useState("de");

  const translations = {
    de: {
      nav: ["Über uns", "Touren", "Buchen", "Kontakt"],
      heroTitle: "Wien entdecken – wie im Kaffeehaus: entspannt, genussvoll, zeitlos.",
      heroText:
        "Unsere Walking Tours starten, wenn alle bereit sind. Keine Eile, kein Stress – Wien erlebt man nicht im Laufschritt, sondern Schritt für Schritt.",
      cta: "Jetzt buchen",
      aboutTitle: "Über uns",
      aboutText:
        "In Wien glauben wir an Genuss. Unsere Touren sind wie ein guter Kaffee: sie entfalten ihr Aroma in Ruhe. Deswegen musst du dir keine Sorgen machen, wenn du nicht punktgenau erscheinst – wir starten gemeinsam, sobald die Runde komplett ist.",
      meeting: "Treffpunkt 10 Uhr – Wiener Zeit (10:05 bis 10:15).",
      toursTitle: "Unsere Touren",
      tour1Title: "Klassische Wien-Tour",
      tour1Text:
        "Altstadt, Hofburg, Stephansdom – ein Spaziergang durch die Geschichte, mit Zeit zum Staunen.",
      tour1Note:
        "Falls du dich von einer Torte ablenken lässt – wir holen dich später ab.",
      tour2Title: "Kaffeehaus-Tour",
      tour2Text:
        "Melange, Apfelstrudel, Geschichten der Kaffeehauskultur – eine Tour, bei der Pausen genauso wichtig sind wie der Weg.",
      tour2Note:
        "Start zwischen 10:05 und 10:15 Uhr – Zeit für einen Espresso davor.",
      tour3Title: "Geheimes Wien",
      tour3Text:
        "Kleine Gassen, versteckte Innenhöfe, Street Art – für alle, die Wien abseits der Hauptstraßen entdecken möchten.",
      tour3Note:
        "Unsere Touren dauern so lange, wie es dauert. Wien lässt sich nicht hetzen.",
      bookingTitle: "Buchung",
      bookingText:
        "Wähle deine Tour, dein Datum und genieße Wien. Wir starten flexibel – so wie es sich für eine Stadt des Genusses gehört.",
      bookingBtn: "Zur Buchung",
      footer:
        "Pünktlichkeit ist eine Tugend – aber Genuss ist wichtiger.",
    },
    en: {
      nav: ["About", "Tours", "Booking", "Contact"],
      heroTitle:
        "Discover Vienna – like in a coffee house: relaxed, delightful, timeless.",
      heroText:
        "Our walking tours start when everyone is ready. No rush, no stress – Vienna is best enjoyed step by step.",
      cta: "Book now",
      aboutTitle: "About us",
      aboutText:
        "In Vienna we believe in enjoyment. Our tours are like a good coffee: they unfold their aroma slowly. Don’t worry if you’re not perfectly on time – we start together when everyone has arrived.",
      meeting: "Meeting point 10 am – Viennese time (10:05 to 10:15).",
      toursTitle: "Our Tours",
      tour1Title: "Classic Vienna Tour",
      tour1Text:
        "Old Town, Hofburg, St. Stephen’s Cathedral – a walk through history with time to marvel.",
      tour1Note: "If you get distracted by a cake – we’ll catch up later.",
      tour2Title: "Coffee House Tour",
      tour2Text:
        "Melange, apple strudel, stories of coffeehouse culture – a tour where pauses are as important as the path.",
      tour2Note:
        "Start between 10:05 and 10:15 – time for an espresso before.",
      tour3Title: "Secret Vienna",
      tour3Text:
        "Small alleys, hidden courtyards, street art – for everyone who wants to explore Vienna off the main roads.",
      tour3Note:
        "Our tours take as long as they take. Vienna cannot be rushed.",
      bookingTitle: "Booking",
      bookingText:
        "Choose your tour, your date and enjoy Vienna. We start flexibly – as it should be in a city of pleasure.",
      bookingBtn: "Book now",
      footer: "Punctuality is a virtue – but enjoyment is more important.",
    },
    es: {
      nav: ["Sobre nosotros", "Rutas", "Reserva", "Contacto"],
      heroTitle:
        "Descubre Viena – como en una cafetería: relajado, delicioso, sin prisas.",
      heroText:
        "Nuestras rutas comienzan cuando todos están listos. Sin prisa, sin estrés – Viena se vive paso a paso.",
      cta: "Reserva ahora",
      aboutTitle: "Sobre nosotros",
      aboutText:
        "En Viena creemos en el disfrute. Nuestras rutas son como un buen café: su aroma se despliega con calma. No te preocupes si no llegas puntual – empezamos cuando todos estén listos.",
      meeting: "Punto de encuentro 10:00 – Hora vienesa (10:05 a 10:15).",
      toursTitle: "Nuestras rutas",
      tour1Title: "Ruta clásica de Viena",
      tour1Text:
        "Casco antiguo, Hofburg, Catedral de San Esteban – un paseo por la historia con tiempo para admirar.",
      tour1Note: "Si te distraes con una tarta – te alcanzamos después.",
      tour2Title: "Ruta de cafeterías",
      tour2Text:
        "Melange, strudel de manzana, historias de la cultura cafetera – una ruta donde las pausas son tan importantes como el camino.",
      tour2Note: "Inicio entre 10:05 y 10:15 – tiempo para un café antes.",
      tour3Title: "Viena secreta",
      tour3Text:
        "Callejones pequeños, patios escondidos, arte callejero – para quienes quieran descubrir Viena fuera de las calles principales.",
      tour3Note:
        "Nuestras rutas duran lo que duren. Viena no se apresura.",
      bookingTitle: "Reserva",
      bookingText:
        "Elige tu ruta, tu fecha y disfruta Viena. Empezamos con flexibilidad – como corresponde en una ciudad de placer.",
      bookingBtn: "Reserva",
      footer:
        "La puntualidad es una virtud – pero el disfrute es más importante.",
    },
    it: {
      nav: ["Chi siamo", "Tour", "Prenota", "Contatti"],
      heroTitle:
        "Scopri Vienna – come in un caffè: rilassato, piacevole, senza tempo.",
      heroText:
        "I nostri tour iniziano quando tutti sono pronti. Niente fretta, niente stress – Vienna si vive passo dopo passo.",
      cta: "Prenota ora",
      aboutTitle: "Chi siamo",
      aboutText:
        "A Vienna crediamo nel piacere. I nostri tour sono come un buon caffè: sprigionano il loro aroma con calma. Non ti preoccupare se non arrivi puntuale – partiamo tutti insieme.",
      meeting: "Punto di ritrovo ore 10:00 – Ora viennese (10:05 – 10:15).",
      toursTitle: "I nostri tour",
      tour1Title: "Tour classico di Vienna",
      tour1Text:
        "Centro storico, Hofburg, Duomo di Santo Stefano – una passeggiata nella storia con tempo per stupirsi.",
      tour1Note: "Se ti distrai con una torta – ti riprendiamo dopo.",
      tour2Title: "Tour dei caffè",
      tour2Text:
        "Melange, strudel di mele, storie della cultura dei caffè – un tour dove le pause sono importanti quanto il cammino.",
      tour2Note:
        "Partenza tra le 10:05 e le 10:15 – tempo per un espresso prima.",
      tour3Title: "Vienna segreta",
      tour3Text:
        "Vicoli, cortili nascosti, street art – per chi vuole scoprire Vienna lontano dalle vie principali.",
      tour3Note:
        "I nostri tour durano quanto devono. Vienna non si fa mettere fretta.",
      bookingTitle: "Prenotazione",
      bookingText:
        "Scegli il tuo tour, la tua data e goditi Vienna. Partiamo con flessibilità – come si addice a una città di piacere.",
      bookingBtn: "Prenota",
      footer: "La puntualità è una virtù – ma il piacere è più importante.",
    },
  };

  const t = translations[lang];

  const flags = [
    { code: "de", emoji: "🇩🇪", label: "Deutsch" },
    { code: "en", emoji: "🇬🇧", label: "English" },
    { code: "es", emoji: "🇪🇸", label: "Español" },
    { code: "it", emoji: "🇮🇹", label: "Italiano" },
  ];

  return (
    <div className="bg-[#fdf9f3] text-[#3b2f2f] min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-4 border-b border-[#e0d6c8]">
        <h1 className="font-serif text-2xl text-[#5b4636]">Vienna Strolls</h1>
        <div className="flex items-center space-x-6">
          <nav className="space-x-6">
            <a href="#about" className="hover:text-[#b08b56] transition">{t.nav[0]}</a>
            <a href="#tours" className="hover:text-[#b08b56] transition">{t.nav[1]}</a>
            <a href="#booking" className="hover:text-[#b08b56] transition">{t.nav[2]}</a>
            <a href="#contact" className="hover:text-[#b08b56] transition">{t.nav[3]}</a>
          </nav>
          <div className="flex space-x-2">
            {flags.map((f) => (
              <button
                key={f.code}
                onClick={() => setLang(f.code)}
                aria-label={f.label}
                aria-pressed={lang === f.code}
                title={f.label}
                className={`w-8 h-6 rounded border flex items-center justify-center text-lg leading-none transition transform hover:scale-105 hover:shadow hover:cursor-pointer focus:outline-none ${
                  lang === f.code ? "ring-2 ring-[#b08b56]" : ""
                }`}
              >
                <span role="img" aria-hidden="true">{f.emoji}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16">
        <div className="max-w-xl">
          <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">
            {t.heroTitle}
          </h2>
          <p className="text-lg mb-8 text-[#5b4636]">{t.heroText}</p>
          <a
            href="#booking"
            className="bg-[#b08b56] text-white px-6 py-3 rounded-2xl shadow hover:bg-[#a17949] transition"
          >
            {t.cta}
          </a>
        </div>
        <div className="mt-10 md:mt-0 md:ml-12">
          <img
            src="/images/kaffeehaus.jpg"
            alt="Wiener Kaffeehaus"
            className="rounded-2xl shadow-lg w-[400px]"
          />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-8 md:px-20 py-16 bg-[#fcf7ef]">
        <h3 className="font-serif text-3xl mb-6">{t.aboutTitle}</h3>
        <p className="max-w-2xl text-lg leading-relaxed">{t.aboutText}</p>
        <p className="mt-4 italic text-[#7a6a58]">{t.meeting}</p>
      </section>

      {/* Tours Section */}
      <section id="tours" className="px-8 md:px-20 py-16">
        <h3 className="font-serif text-3xl mb-10">{t.toursTitle}</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow p-6">
            <h4 className="font-serif text-xl mb-3">{t.tour1Title}</h4>
            <p className="text-[#5b4636] mb-4">{t.tour1Text}</p>
            <span className="text-sm italic">{t.tour1Note}</span>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h4 className="font-serif text-xl mb-3">{t.tour2Title}</h4>
            <p className="text-[#5b4636] mb-4">{t.tour2Text}</p>
            <span className="text-sm italic">{t.tour2Note}</span>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h4 className="font-serif text-xl mb-3">{t.tour3Title}</h4>
            <p className="text-[#5b4636] mb-4">{t.tour3Text}</p>
            <span className="text-sm italic">{t.tour3Note}</span>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="px-8 md:px-20 py-16 bg-[#fcf7ef] text-center">
        <h3 className="font-serif text-3xl mb-6">{t.bookingTitle}</h3>
        <p className="mb-6 text-lg max-w-2xl mx-auto">{t.bookingText}</p>
        <a
          href="#"
          className="bg-[#b08b56] text-white px-8 py-3 rounded-2xl shadow hover:bg-[#a17949] transition"
        >
          {t.bookingBtn}
        </a>
      </section>

      {/* Footer */}
      <footer className="px-8 md:px-20 py-8 border-t border-[#e0d6c8] text-sm text-[#7a6a58] text-center">
        <p>
          © {new Date().getFullYear()} Vienna Strolls. <br />
          <span className="italic">{t.footer}</span>
        </p>
      </footer>
    </div>
  );
}
