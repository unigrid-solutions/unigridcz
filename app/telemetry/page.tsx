import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Unigrid Telemetry – dohled stanic a technologií | Unigrid Solutions",
  description:
    "Webová aplikace pro dohled vodohospodářské a technologické infrastruktury. Čtení z PLC přes Modbus TCP a MQTT, alarmy s kvitací, notifikace e-mailem, SMS a Telegramem, grafy a historie, dashboard na míru, aplikace v telefonu, zápis do PLC. Nasazení u vás i provoz u nás.",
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
    title: "Sběr dat ze stanic",
    text: "Čtení z PLC přes Modbus TCP (holding/input registry, coily, 16/32/64bitové typy, škálování), příjem přes MQTT a napojení na externí SQL databáze. Konfigurace stanic a datových bodů přímo v aplikaci.",
    icon: "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0",
  },
  {
    title: "Alarmy s kvitací a historií",
    text: "Pravidla na překročení mezí, digitální stavy i rychlost změny, s hysterezí, zpožděním a závažností. Operátor alarm kvituje s komentářem, každý alarm zůstává v historii.",
    icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
  },
  {
    title: "Notifikace e-mailem, SMS a Telegramem",
    text: "Skupiny příjemců s eskalací a tichými hodinami (kritické alarmy projdou vždy). E-mail přes váš SMTP nebo e-mailovou službu, SMS přes vlastní LTE bránu nebo SMS službu, zprávy v Telegramu, volitelně webhook. Každý pokus o doručení je zalogovaný.",
    icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "Hlídání výpadku komunikace",
    text: "Když stanice přestane odpovídat, aplikace sama vyvolá alarm výpadku komunikace a po obnovení spojení ho zase ukončí. Nemusíte to nastavovat pro každý bod zvlášť.",
    icon: "M18.364 5.636a9 9 0 010 12.728m-2.829-2.829a5 5 0 000-7.07m-4.243 7.07a5 5 0 010-7.07m-2.828 9.9a9 9 0 010-12.728M12 12h.01",
  },
  {
    title: "Historie jen při změně",
    text: "Do databáze se ukládá hodnota, až když se změní o nastavitelnou Deltu – ne každé přečtení. Výpadek je zaznamenaný jednou, kontrolní zápis drží historii souvislou. Grafy, agregace vážené časem, export CSV.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    title: "Zápis do PLC s kontrolou",
    text: "Jen u bodů označených jako zapisovatelné, jen v povoleném rozsahu min/max a jen pro role s oprávněním. Hodnota se po zápisu zpětně ověří čtením a příkaz se zapíše do auditního záznamu.",
    icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  },
  {
    title: "Technologická schémata",
    text: "Vlastní SVG schéma stanice s navázanými živými hodnotami. Editor je součástí aplikace, schémata se při uložení i zobrazení čistí od skriptů.",
    icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
  },
  {
    title: "Role a oprávnění",
    text: "Administrátor spravuje stanice, body, pravidla a uživatele. Operátor kvituje alarmy a zapisuje do PLC. Prohlížeč jen sleduje. Nový uživatel si při prvním přihlášení musí změnit heslo.",
    icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
  },
  {
    title: "Grafy podle vás",
    text: "Poskládejte si graf z bodů libovolných stanic: více panelů pod sebou, vlastní osy a měřítka, prahové čáry, popisky. Pohled si uložíte, sdílíte s kolegy a exportujete do CSV nebo obrázku.",
    icon: "M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z",
  },
  {
    title: "Dashboard na míru",
    text: "Přehled stanic, aktivních alarmů nebo konkrétní hodnoty si rozložíte z widgetů na plochu. Zvlášť pro počítač, tablet a telefon, s oblíbenými stanicemi a filtrem jen na ty s problémem.",
    icon: "M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 12a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z",
  },
  {
    title: "Aplikace v telefonu",
    text: "Telemetry se dá nainstalovat na plochu telefonu jako aplikace. Rozhraní je navržené i pro malou obrazovku a alarmy vidíte, i když zrovna nejste u počítače.",
    icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
  },
  {
    title: "Více organizací",
    text: "Každá organizace má vlastní stanice, uživatele a nastavení notifikací, oddělené od ostatních. Jeden uživatel může patřit do více organizací a mezi nimi se přepíná.",
    icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2M5 21H3M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5",
  },
];

const security = [
  {
    title: "Žádné skryté spojení ven",
    text: "Aplikace nepoužívá CDN, cizí fonty ani analytiku. Odchozí spojení jsou jen ta, která nastavíte: stanice, MQTT broker, e-mail, SMS brána nebo Telegram. Bez nich běží i v síti bez internetu.",
  },
  {
    title: "Malá útočná plocha",
    text: "Zvenku je otevřený jen HTTPS. Databáze i aplikační server poslouchají pouze na místní smyčce, všechen provoz prochází reverzní proxy s TLS.",
  },
  {
    title: "Přihlášení a relace",
    text: "Tokeny s krátkou platností a rotací; odhlášení, změna hesla nebo deaktivace uživatele zneplatní všechny jeho relace. Hesla ke zdrojům dat jsou v databázi šifrovaná (AES-256) a API je nikdy nevrací.",
  },
  {
    title: "Auditní záznam",
    text: "Přihlášení, změny konfigurace, příkazy do PLC i kvitace a uzavření alarmů se zapisují s uživatelem, časem a původní hodnotou.",
  },
  {
    title: "Zálohy a obnova",
    text: "Denní záloha databáze i konfigurace, volitelně na NAS. Obnova na stejném nebo novém stroji jedním skriptem. Aktualizace si před zásahem udělá zálohu a při neúspěchu se vrátí na předchozí verzi.",
  },
  {
    title: "Dohled nad samotnou aplikací",
    text: "Veřejný koncový bod /health pro váš monitoring (Zabbix, PRTG, Nagios). Místní hlídač aplikaci restartuje, pokud třikrát po sobě neodpoví.",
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
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
              <div className="max-w-4xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-px w-12 bg-primary-600"></div>
                  <span className="font-mono text-xs tracking-widest uppercase text-primary-600">
                    Produkt
                  </span>
                </div>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight tracking-tight mb-6">
                  <span className="text-primary-600">Unigrid Telemetry</span>
                  <br />
                  dohled stanic a technologií v prohlížeči
                </h1>
                <p className="text-lg md:text-xl text-neutral-500 mb-8 leading-relaxed">
                  Webová aplikace pro dohled vodohospodářské a technologické
                  infrastruktury: čte data z PLC, hlídá meze, posílá alarmy
                  e-mailem, SMS a Telegramem a ukládá historii. Běží u vás na vlastním
                  serveru, nebo ji provozujeme my.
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
                <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
                  {[
                    ["Modbus TCP", "čtení i zápis"],
                    ["MQTT", "příjem dat"],
                    ["E-mail / SMS / Telegram", "alarmy"],
                    ["Offline", "instalace bez internetu"],
                  ].map(([k, v]) => (
                    <div key={k} className="border-t-2 border-primary-600 pt-3">
                      <dt className="font-heading font-bold text-neutral-900">{k}</dt>
                      <dd className="text-sm text-neutral-500">{v}</dd>
                    </div>
                  ))}
                </dl>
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
                  desítky lokalit s tisíci měřicími body. Vznikla při práci na
                  řídicích systémech a je stavěná tak, aby ji správce nebo
                  dispečer obsluhoval sám, bez programátora.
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

        {/* Klíčové funkce */}
        <section id="funkce" className="py-20 md:py-32 bg-neutral-50 noise-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
                Klíčové funkce
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Všechno, co je potřeba k běžnému dohledu a zásahu, na jednom
                místě. Nic z toho nevyžaduje úpravu kódu – nastavuje se
                v aplikaci.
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
                  Instalační balík obsahuje vše včetně databáze a webového
                  serveru s TLS. Instaluje se jedním skriptem na Linux
                  (Debian/Ubuntu) – fyzický stroj, virtuální stroj nebo LXC
                  kontejner – a funguje i v síti bez přístupu k internetu.
                </p>
                <ul className="space-y-2.5 text-sm text-neutral-600">
                  {[
                    "Nároky: 2 vCPU, 4 GB RAM, 40 GB disk",
                    "Certifikát: interní CA, váš firemní certifikát nebo Let's Encrypt",
                    "Aktualizace, zálohy i obnova bez internetu, z balíku",
                    "SMS přes váš LTE router se SIM, e-mail přes váš SMTP",
                    "Dohled přes /health ve vašem monitoringu",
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
                  Nechcete se starat o server? Aplikaci provozujeme na vlastní
                  instanci, vy ji jen otevřete v prohlížeči. Stanice se
                  připojují přes LTE routery nebo VPN, aktualizace a zálohy
                  řešíme my.
                </p>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  {[
                    "Bez vlastního hardwaru a správy serveru",
                    "Vaše organizace s vlastními účty, rolemi a notifikacemi",
                    "Stanice přes LTE router a VPN, včetně přehledu signálu a spotřeby dat modemu",
                    "Časově omezený servisní přístup k PLC přes VPN",
                    "Stejná aplikace – přechod na vlastní server je možný kdykoliv",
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
              V obou variantách pomůžeme s připojením stanic: nastavení Modbus
              registrů, MQTT zdrojů, alarmových pravidel a skupin příjemců.
              Na stávající PLC nic neměníme – aplikace z něj jen čte a zapisuje
              do bodů, které povolíte.
            </p>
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
                Navržená pro provozní sítě
              </h2>
              <p className="text-lg text-neutral-600">
                Technologická síť není kancelářská síť. Aplikace proto počítá
                s tím, že běží izolovaně, bez internetu a bez správce na místě.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              <p className="mt-8 text-sm text-neutral-500">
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
