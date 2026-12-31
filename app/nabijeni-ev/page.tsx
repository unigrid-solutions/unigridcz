import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CHARGER_NAME } from "@/lib/charger";

export const metadata: Metadata = {
  title: `${CHARGER_NAME} – správa nabíjecích stanic | Unigrid Solutions`,
  description:
    "Webová aplikace pro správu nabíječek elektromobilů: nabíjení na kartu nebo z telefonu, rozlišení firemního a soukromého nabíjení a měsíční přehled spotřeby pro účetní.",
  keywords: [
    CHARGER_NAME,
    "nabíjecí stanice",
    "wallbox",
    "správa nabíjení",
    "firemní elektromobily",
    "RFID",
    "OCPP",
    "měsíční přehled",
    "vyúčtování nabíjení",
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
    title: "Kdo kolik nabíjel?",
    text: "Nabíječku ve firmě nebo v areálu používá víc lidí a nikdo neví, kdo kolik odebral. Každé nabíjení se zapíše: kdo, kdy, na které nabíječce a kolik kWh.",
  },
  {
    title: "Firemní, nebo soukromé?",
    text: "Služební auto a soukromé auto zaměstnance nabíjejí ze stejné zásuvky. Každé nabíjení nese označení firemní nebo soukromé, takže máte podklad pro vyúčtování a náhrady.",
  },
  {
    title: "Kdo smí nabíjet",
    text: "Nabíjí jen ten, kdo má platnou kartu a přístup do dané lokality. Ztracenou nebo vrácenou kartu v aplikaci vyřadíte.",
  },
  {
    title: "Víc nabíječek, víc míst",
    text: "Garáž u kanceláře, parkoviště v areálu, další pobočka. Všechno v jedné aplikaci a každý vidí jen to, co mu patří.",
  },
];

const features = [
  {
    title: "Všechny nabíječky na jednom místě",
    text: "Nabíječky ve všech lokalitách spravujete z jedné webové aplikace, v počítači i v telefonu.",
    icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    title: "Běžné komerční nabíječky",
    text: "Připojíte nabíječky s protokolem OCPP 1.6. Aplikace umí i naše jednoduché zařízení se čtečkou karet.",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
  },
  {
    title: "Nabíjení na kartu",
    text: "Nabíjení se spustí přiložením karty. Aplikace ověří, že karta platí a že její majitel smí v dané lokalitě nabíjet.",
    icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  },
  {
    title: "Firemní a soukromé nabíjení",
    text: "U každé karty určíte, jestli je firemní, nebo soukromá, a můžete k ní zapsat SPZ auta. Nabíjení si tyto údaje uloží, pozdější změna karty historii nepřepíše.",
    icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "Start z telefonu",
    text: "Na nabíječce je štítek s QR kódem. Po naskenování a přihlášení se otevře její stránka, vyberete auto a spustíte nabíjení.",
    icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
  },
  {
    title: "Historie a cena",
    text: "U každého nabíjení vidíte odebranou energii v kWh. Uživateli nastavíte cenu za kWh a aplikace spočítá, kolik jeho nabíjení stálo.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Měsíční přehled pro účetní",
    text: "Spotřeba za měsíc podle účelu (firemní, soukromé), podle lidí a podle aut. Stáhnete ji jako soubor pro Excel, s časy podle českého času.",
    icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    title: "Uživatelé a práva",
    text: "Správce nastavuje vše ve své organizaci. Uživatel vidí jen svoje nabíjení a nabíječky v lokalitách, kam má přístup. Víc firem má v jedné aplikaci svá data odděleně.",
    icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
  },
];

const steps = [
  {
    title: "Připojte nabíječky",
    text: "Nabíječky založíte v aplikaci a rozdělíte je do lokalit. Ke každé si vytisknete štítek s QR kódem.",
  },
  {
    title: "Přidejte lidi a karty",
    text: "Založíte uživatele, přidělíte jim lokality a karty. U karty nastavíte, jestli je firemní, nebo soukromá, a SPZ auta.",
  },
  {
    title: "Sledujte a vyúčtujte",
    text: "Nabíjení se zapisuje samo. Na konci měsíce stáhnete přehled spotřeby podle účelu, lidí a aut.",
  },
];

const upcoming = [
  {
    title: "Nabíjení z přebytků fotovoltaiky",
    text: "Nabíječky budou přizpůsobovat výkon tomu, kolik elektřiny zrovna vyrábí vaše fotovoltaika. Funkci máme rozpracovanou a zatím ji nenabízíme.",
  },
  {
    title: "Řídicí jednotka přímo na místě",
    text: "Jednotka v lokalitě bude sama ověřovat karty a řídit nabíjení, takže nabíjení na kartu poběží i bez internetu. Bez spojení nepůjde jen start z telefonu. Část v aplikaci je hotová, samotnou jednotku ještě dokončujeme.",
  },
];

export default function NabijeniEV() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-20 md:pt-24 noise-bg">
          <div className="dot-grid">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-px w-12 bg-primary-600"></div>
                  <span className="font-mono text-xs tracking-widest uppercase text-primary-600">
                    Produkt
                  </span>
                </div>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-5xl font-bold text-neutral-900 leading-tight tracking-tight mb-6">
                  <span className="text-primary-600">{CHARGER_NAME}</span>
                  <span className="sr-only"> – </span>
                  <br />
                  správa nabíjení elektromobilů
                </h1>
                <p className="text-lg md:text-xl text-neutral-500 mb-8 leading-relaxed max-w-3xl">
                  Webová aplikace pro nabíječky ve firmě, v areálu nebo v obci.
                  Víte, kdo kdy kolik nabíjel a jestli firemně, nebo soukromě,
                  a na konci měsíce máte přehled pro účetní.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={`mailto:info@unigrid.cz?subject=${CHARGER_NAME} - ukázka`}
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
                    ["RFID karty", "kdo smí nabíjet"],
                    ["Firemní × soukromé", "u každého nabíjení"],
                    ["Měsíční přehled", "export do Excelu"],
                    ["Start z telefonu", "přes QR štítek"],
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
                  src="/nabijeni-ev/prehled.webp"
                  alt={`Přehled ${CHARGER_NAME}: nabíječky, jejich stav a právě probíhající nabíjení`}
                  width={1600}
                  height={989}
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
                  Přehled o nabíjení bez sešitu a tabulek
                </h2>
                <p className="text-neutral-600 leading-relaxed">
                  {CHARGER_NAME} je určený firmám s elektromobily, správcům
                  budov a areálů i obcím – od jedné nabíječky po několik
                  lokalit. Přehledy jsou psané pro správce a účetní, ne pro
                  techniky.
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
                Co aplikace umí už dnes.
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

            <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl text-sm text-neutral-600">
              {[
                "Výpadek spojení záznam nabíjení nepřeruší. Údaje, které nabíječka pošle později, se doplní s původními časy.",
                "Ruční oprava záznamu nabíjení se zapíše do historie změn i s původní hodnotou.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckIcon className="w-4 h-4 text-primary-600 mt-0.5" />
                  {t}
                </li>
              ))}
            </ul>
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
                Takhle vypadá aplikace při běžném provozu.
              </p>
            </div>
            <div className="max-w-5xl mx-auto">
              <img
                src="/nabijeni-ev/prehled.webp"
                alt="Přehled se stavem nabíječek, kdo právě nabíjí a kolik, a poslední události"
                width={1600}
                height={989}
                loading="lazy"
                className="w-full h-auto rounded-2xl border border-neutral-200 shadow-xl"
              />
              <p className="mt-3 text-sm text-neutral-500 text-center">
                Přehled: které nabíječky jsou volné, kde se nabíjí a co se naposledy dělo.
              </p>
            </div>
            <div className="max-w-5xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-5 gap-10 items-center">
              <div className="md:col-span-3">
                <img
                  src="/nabijeni-ev/mesicni-prehled.webp"
                  alt="Měsíční přehled: kWh a částky firemně a soukromě, rozpis podle lidí a tlačítko exportu"
                  width={1400}
                  height={875}
                  loading="lazy"
                  className="w-full h-auto rounded-2xl border border-neutral-200 shadow-lg"
                />
                <p className="mt-3 text-sm text-neutral-500 text-center">
                  Měsíční přehled: firemní a soukromé nabíjení po lidech a autech, export pro účetní.
                </p>
              </div>
              <div className="md:col-span-2">
                <img
                  src="/nabijeni-ev/telefon.webp"
                  alt="Stránka nabíječky v telefonu po načtení QR štítku: výběr auta a tlačítko Spustit nabíjení"
                  width={560}
                  height={718}
                  loading="lazy"
                  className="w-full max-w-xs mx-auto h-auto rounded-3xl border border-neutral-200 shadow-lg"
                />
                <p className="mt-3 text-sm text-neutral-500 text-center">
                  V telefonu: načtete QR štítek, vyberete auto a spustíte nabíjení.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Jak to funguje */}
        <section id="jak-to-funguje" className="py-20 md:py-32 noise-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
                Jak to funguje
              </h2>
              <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
                Tři kroky od připojení nabíječky po přehled za měsíc.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  className="relative bg-white border border-neutral-200 rounded-2xl p-8 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary-500 rounded-l-2xl"></div>
                  <span className="font-mono text-xs tracking-widest uppercase text-primary-600">
                    Krok {i + 1}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-neutral-900 mt-2 mb-3">{s.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Připravujeme */}
        <section id="pripravujeme" className="py-20 md:py-32 bg-neutral-50 noise-bg">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-12 bg-energy-600"></div>
                <span className="font-mono text-xs tracking-widest uppercase text-energy-600">
                  Připravujeme
                </span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-4">
                Na čem pracujeme
              </h2>
              <p className="text-lg text-neutral-600">
                Tyhle funkce zatím nejsou hotové. Píšeme o nich, ať víte, kam
                aplikace směřuje.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {upcoming.map((u) => (
                <div
                  key={u.title}
                  className="relative bg-white border border-neutral-200 rounded-2xl p-8 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-energy-500 rounded-l-2xl"></div>
                  <span className="inline-block font-mono text-xs tracking-widest uppercase text-energy-700 bg-energy-50 border border-energy-200 rounded-full px-3 py-1">
                    Připravujeme
                  </span>
                  <h3 className="font-heading text-xl font-bold text-neutral-900 mt-4 mb-3">{u.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{u.text}</p>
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
                Chcete to vidět?
              </h2>
              <p className="text-lg text-neutral-400 mb-8">
                Ozvěte se, domluvíme ukázku a probereme, jak k aplikaci připojit
                vaše nabíječky.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`mailto:info@unigrid.cz?subject=${CHARGER_NAME} - ukázka`}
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
                Máte fotovoltaiku a chcete víc využít, co vyrobí?{" "}
                <Link href="/chytre-rizeni-fve" className="text-neutral-300 hover:text-white link-reveal">
                  Chytré řízení FVE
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
