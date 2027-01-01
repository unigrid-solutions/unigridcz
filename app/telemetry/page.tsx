import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Unigrid Telemetry – dohled stanic a technologií | Unigrid Solutions",
  description:
    "Webová aplikace pro dohled stanic a technologií: vidíte, co se děje, dostanete zprávu o poruše a máte historii hodnot. Nasazení u vás i provoz u nás.",
  keywords: [
    "Unigrid Telemetry",
    "telemetrie",
    "SCADA",
    "dohled",
    "monitoring",
    "Modbus TCP",
    "MQTT",
    "alarmy",
    "PLC",
    "vodohospodářství",
    "ČOV",
    "vodojem",
  ],
};

const CheckIcon = ({ className = "w-4 h-4 text-primary-600" }: { className?: string }) => (
  <svg className={`${className} flex-shrink-0`} fill="currentColor" viewBox="0 0 20 20">
    <path
      fillRule="evenodd"
      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
      clipRule="evenodd"
    />
  </svg>
);

const problems = [
  {
    title: "Stanice bez obsluhy",
    text: "Čerpací stanice, vodojemy nebo čistírny stojí daleko od kanceláře. Místo objíždění vidíte aktuální hodnoty všech stanic na jedné obrazovce.",
  },
  {
    title: "Porucha, o které se dozvíte pozdě",
    text: "Překročení hladiny, výpadek čerpadla nebo ztráta spojení vyvolá alarm a odejde e-mailem, SMS nebo zprávou v Telegramu lidem, kteří mají službu.",
  },
  {
    title: "Chybějící historie",
    text: "Průběhy hladin, průtoků a stavů zůstávají uložené pro zpětné dohledání. Grafy si poskládáte sami, uložíte a exportujete do tabulky nebo obrázku.",
  },
  {
    title: "Zásah na dálku",
    text: "Změna žádané hodnoty nebo přepnutí režimu bez cesty na místo – s kontrolou rozsahu, oprávnění a záznamem, kdo co změnil.",
  },
];

const features = [
  {
    title: "Všechny stanice na jednom místě",
    text: "Aktuální hladiny, průtoky, chod čerpadel a další měření z vašich stanic vidíte v prohlížeči i v telefonu. Nemusíte nic programovat.",
    icon: "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0",
  },
  {
    title: "Alarmy, které dorazí včas",
    text: "Sami nastavíte, kdy se má ozvat poplach: vysoká hladina, porucha, výpadek spojení se stanicí. Zpráva přijde e-mailem, SMS nebo do Telegramu tomu, kdo má službu. Alarm potvrdíte a zůstane v historii.",
    icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
  },
  {
    title: "Grafy a historie",
    text: "Průběhy za dny, týdny i roky. Graf si poskládáte z libovolných měření, uložíte ho a můžete ho poslat kolegům nebo stáhnout do Excelu.",
    icon: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z",
  },
  {
    title: "Zásah na dálku",
    text: "Změna žádané hodnoty nebo přepnutí režimu bez cesty na místo. Zapisovat smí jen vybraní lidé a každá změna se zaznamená.",
    icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  },
  {
    title: "Úvodní přehled podle vás",
    text: "Na úvodní obrazovce nechte jen to, co vás zajímá: třeba stanice s poruchou a aktivní alarmy. Zvlášť pro počítač a pro telefon.",
    icon: "M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 12a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z",
  },
  {
    title: "V telefonu jako aplikace",
    text: "Telemetry si můžete dát na plochu telefonu. Alarmy a hodnoty vidíte, i když zrovna nejste u počítače.",
    icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
  },
  {
    title: "Schéma technologie",
    text: "Živé hodnoty přímo ve schématu stanice, například vodojemu nebo čistírny. Schéma si upravíte v aplikaci.",
    icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
  },
  {
    title: "Uživatelé a práva",
    text: "Každý vidí a smí jen to, co mu přidělíte: sledovat, potvrzovat alarmy, nebo nastavovat. Víc firem nebo obcí může mít v jedné aplikaci své stanice odděleně.",
    icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
  },
];

const security = [
  {
    title: "Přenos dat přes šifrovanou VPN",
    text: "Stanice se k serveru připojují šifrovaným VPN tunelem, ne přes otevřený internet. Vaše PLC není zvenku dostupné a data cestou nikdo nepřečte. Do aplikace se přihlašujete přes zabezpečené HTTPS.",
  },
  {
    title: "Data máte pod kontrolou",
    text: "Aplikace neposílá data na cizí služby ani nesleduje uživatele. Běží u vás nebo na našem serveru a data patří vám.",
  },
  {
    title: "Kdo co udělal",
    text: "Každý má vlastní účet. Přihlášení, změny nastavení, zásahy do technologie i potvrzení alarmů se zapisují s časem a jménem.",
  },
  {
    title: "Zálohy a bezpečné aktualizace",
    text: "Data se zálohují každý den. Při aktualizaci se nejdřív udělá záloha a kdyby se něco nepovedlo, vrátí se předchozí verze.",
  },
];

export default function Telemetry() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-20 md:pt-24 noise-bg">
          <div className="dot-grid">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 md:pt-12 md:pb-32">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-px w-12 bg-primary-600"></div>
                  <span className="font-mono text-xs tracking-widest uppercase text-primary-600">
                    Produkt
                  </span>
                </div>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-5xl font-bold text-neutral-900 leading-tight tracking-tight mb-6">
                  <span className="text-primary-600">Unigrid Telemetry</span>
                  <br />
                  dohled stanic a technologií v prohlížeči
                </h1>
                <p className="text-lg md:text-xl text-neutral-500 mb-8 leading-relaxed">
                  Webová aplikace, která ukazuje, co se děje na vašich
                  stanicích, hlídá poruchy a pošle zprávu, když je potřeba
                  zasáhnout. Běží u vás na serveru, nebo ji provozujeme my.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="#kontakt"
                    className="inline-flex items-center justify-center bg-neutral-900 text-white px-8 py-4 rounded-full hover:bg-primary-600 transition-colors font-heading font-semibold text-center"
                  >
                    Domluvit ukázku
                  </a>
                  <a
                    href="#funkce"
                    className="inline-flex items-center justify-center border-2 border-neutral-300 text-neutral-700 px-8 py-4 rounded-full hover:border-neutral-900 hover:text-neutral-900 transition-colors font-heading font-semibold text-center"
                  >
                    Co umí
                  </a>
                </div>
                <p className="mt-6 text-sm text-neutral-500">
                  Už Unigrid Telemetry používáte?{" "}
                  <a
                    href="https://telemetry.unigrid.cz"
                    className="font-medium text-primary-600 hover:text-primary-700 underline underline-offset-4"
                  >
                    Přihlásit se do aplikace
                  </a>
                </p>
                <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl">
                  {[
                    ["Vše na jednom místě", "všechny stanice"],
                    ["Alarmy", "e-mail, SMS, Telegram"],
                    ["Grafy", "historie a export"],
                    ["V telefonu", "jako aplikace"],
                  ].map(([k, v]) => (
                    <div key={k} className="border-t-2 border-primary-600 pt-3">
                      <dt className="font-heading font-bold text-neutral-900">{k}</dt>
                      <dd className="text-sm text-neutral-500">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="hidden lg:block lg:col-span-6">
                <img
                  src="/telemetry/dashboard.webp"
                  alt="Úvodní přehled Unigrid Telemetry s alarmy, hodnotami a grafem"
                  width={1600}
                  height={1054}
                  className="w-full h-auto rounded-2xl border border-neutral-200 shadow-2xl"
                />
              </div>
            </div>
            </div>
          </div>
        </section>

        {/* Co řeší */}
        <section className="py-20 md:py-32 noise-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-px w-12 bg-primary-600"></div>
                  <span className="font-mono text-xs tracking-widest uppercase text-primary-600">
                    Co řeší
                  </span>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-6">
                  Přehled o technologii, i když u ní nikdo nestojí
                </h2>
                <p className="text-neutral-600 leading-relaxed">
                  Unigrid Telemetry je určená provozovatelům vodohospodářské
                  infrastruktury a menších technologií – od jedné stanice po
                  desítky lokalit. Vznikla při práci na řídicích systémech a je
                  stavěná tak, aby ji technolog nebo dispečer obsluhoval sám,
                  bez programátora.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {problems.map((p) => (
                  <div key={p.title} className="bg-neutral-50 rounded-xl p-6">
                    <h3 className="font-heading font-bold text-neutral-900 mb-2">{p.title}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">{p.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Ukázky */}
        <section id="ukazky" className="py-20 md:py-32 noise-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
                Jak to vypadá
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Takhle vypadá aplikace při běžné práci.
              </p>
            </div>
            <div className="max-w-5xl mx-auto">
              <img
                src="/telemetry/dashboard.webp"
                alt="Úvodní přehled s počtem stanic, aktivními alarmy, aktuálními hodnotami a grafem"
                width={1600}
                height={1054}
                loading="lazy"
                className="w-full h-auto rounded-2xl border border-neutral-200 shadow-xl"
              />
              <p className="mt-3 text-sm text-neutral-500 text-center">
                Úvodní přehled: stanice s poruchou, aktivní alarmy a hodnoty, které vás zajímají.
              </p>
            </div>
            <div className="max-w-5xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-5 gap-10 items-center">
              <div className="md:col-span-3">
                <img
                  src="/telemetry/grafy.webp"
                  alt="Graf přítoku s uloženým pohledem, volbou časového rozsahu a exportem"
                  width={1400}
                  height={799}
                  loading="lazy"
                  className="w-full h-auto rounded-2xl border border-neutral-200 shadow-lg"
                />
                <p className="mt-3 text-sm text-neutral-500 text-center">
                  Grafy: libovolný časový rozsah a export do tabulky nebo obrázku.
                </p>
              </div>
              <div className="md:col-span-2">
                <img
                  src="/telemetry/telefon.webp"
                  alt="Úvodní přehled v telefonu"
                  width={560}
                  height={1212}
                  loading="lazy"
                  className="w-full max-w-xs mx-auto h-auto rounded-3xl border border-neutral-200 shadow-lg"
                />
                <p className="mt-3 text-sm text-neutral-500 text-center">
                  V telefonu: stejné údaje, i když nejste u počítače.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Klíčové funkce */}
        <section id="funkce" className="py-20 md:py-32 bg-neutral-50 noise-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
                Klíčové funkce
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Všechno, co je potřeba k běžnému dohledu a zásahu, na jednom
                místě. Nastavuje se přímo v aplikaci, bez programování.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-white border border-neutral-200 rounded-2xl p-7 hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary-50 border border-primary-200 rounded-xl flex items-center justify-center mb-5">
                    <svg
                      className="w-6 h-6 text-primary-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={f.icon} />
                    </svg>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-neutral-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Jak se nasazuje */}
        <section id="nasazeni" className="py-20 md:py-32 noise-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
                Jak se nasazuje
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Dvě cesty, stejná aplikace. Data zůstávají tam, kde chcete.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* U zákazníka */}
              <div className="relative bg-white border border-neutral-200 rounded-2xl p-8 md:p-10 overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary-500 rounded-l-2xl"></div>
                <span className="font-mono text-xs tracking-widest uppercase text-primary-600">
                  Varianta A
                </span>
                <h3 className="font-heading text-2xl font-bold text-neutral-900 mt-2 mb-4">
                  Na vašem serveru
                </h3>
                <p className="text-neutral-600 leading-relaxed mb-6">
                  Aplikaci nainstalujeme na server ve vaší síti. Funguje i bez
                  internetu, o aktualizace a zálohy se postaráme.</p>
                <ul className="space-y-2.5 text-sm text-neutral-600">
                  {[
                    "Data zůstávají u vás",
                    "Funguje i v uzavřené síti bez internetu",
                    "Aktualizace a zálohy zajistíme",
                    "Technické požadavky pošleme na vyžádání",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <CheckIcon className="w-4 h-4 text-primary-600 mt-0.5" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              {/* U nás */}
              <div className="relative bg-neutral-900 text-white rounded-2xl p-8 md:p-10 overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary-400 rounded-l-2xl"></div>
                <span className="font-mono text-xs tracking-widest uppercase text-primary-400">
                  Varianta B
                </span>
                <h3 className="font-heading text-2xl font-bold mt-2 mb-4">Provoz u nás</h3>
                <p className="text-neutral-300 leading-relaxed mb-6">
                  Nechcete se starat o server? Aplikaci provozujeme my, vy ji jen
                  otevřete v prohlížeči. Stanice připojíme přes LTE modem a šifrovanou VPN, nic z
                  technologie není vystavené do internetu. Aktualizace a zálohy
                  řešíme my.</p>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  {[
                    "Bez vlastního serveru a jeho správy",
                    "Data ze stanic jdou šifrovaným VPN tunelem, ne přes veřejný internet",
                    "Vaše vlastní účty a práva pro vaše lidi",
                    "Přehled o signálu a spotřebě dat u modemu",
                    "Přechod na vlastní server je možný kdykoliv",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <CheckIcon className="w-4 h-4 text-primary-400 mt-0.5" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-8 text-sm text-neutral-500 max-w-3xl">
              V obou variantách pomůžeme s připojením stanic a s nastavením
              alarmů. Na stávajícím PLC nic neměníme – aplikace z něj jen
              čte a zapisuje do míst, která povolíte.</p>
          </div>
        </section>

        {/* Bezpečnost a spolehlivost */}
        <section className="py-20 md:py-32 bg-neutral-50 noise-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-12 bg-primary-600"></div>
                <span className="font-mono text-xs tracking-widest uppercase text-primary-600">
                  Bezpečnost a spolehlivost
                </span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
                Bezpečně a spolehlivě
              </h2>
              <p className="text-lg text-neutral-600">
                Dohled nad technologií musí fungovat, i když se něco pokazí. Proto
                je bezpečnost a spolehlivost součástí od začátku.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {security.map((s) => (
                <div key={s.title} className="bg-white border border-neutral-200 rounded-xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckIcon className="w-5 h-5 text-primary-600" />
                    <h3 className="font-heading font-bold text-neutral-900">{s.title}</h3>
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="kontakt" className="py-20 md:py-32 bg-neutral-900 noise-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white tracking-tight mb-6">
                Chcete to vidět na vlastních datech?
              </h2>
              <p className="text-lg text-neutral-400 mb-8">
                Ozvěte se, domluvíme ukázku a probereme, jak připojit vaše
                stanice – ať už na váš server, nebo k nám.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:info@unigrid.cz?subject=Unigrid Telemetry - ukázka"
                  className="inline-flex items-center justify-center bg-white text-primary-600 px-8 py-4 rounded-full hover:bg-neutral-100 transition-colors font-heading font-semibold text-center"
                >
                  Domluvit ukázku
                </a>
                <a
                  href="tel:+420733348366"
                  className="inline-flex items-center justify-center border-2 border-neutral-600 text-neutral-300 px-8 py-4 rounded-full hover:border-neutral-400 hover:text-white transition-colors font-heading font-semibold text-center"
                >
                  +420 733 348 366
                </a>
              </div>
              <p className="mt-8 text-sm text-neutral-400">
                Už máte přístup?{" "}
                <a
                  href="https://telemetry.unigrid.cz"
                  className="text-neutral-200 hover:text-white link-reveal"
                >
                  Přihlásit se do aplikace
                </a>
              </p>
              <p className="mt-3 text-sm text-neutral-500">
                Hledáte návrh měření a regulace na míru?{" "}
                <Link href="/mar-telemetrie" className="text-neutral-300 hover:text-white link-reveal">
                  Služby MaR a telemetrie
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
