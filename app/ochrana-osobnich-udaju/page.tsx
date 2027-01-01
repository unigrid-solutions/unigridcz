import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Zásady ochrany osobních údajů | Unigrid Solutions",
  description:
    "Jaké osobní údaje zpracováváme na webu unigrid.cz a v aplikaci Unigrid Telemetry, proč, jak dlouho a jaká máte práva.",
};

const h2 = "font-heading text-2xl font-bold text-neutral-900 tracking-tight mt-12 mb-4";
const p = "text-neutral-600 leading-relaxed mb-4";
const ul = "list-disc pl-6 space-y-2 text-neutral-600 leading-relaxed mb-4";
const a = "text-primary-600 underline";

const rows: [string, string, string, string, string][] = [
  [
    "Návštěva webu unigrid.cz",
    "IP adresa a technické údaje požadavku v přístupových logech hostingu (GitHub)",
    "Zobrazení a zabezpečení webu",
    "f) oprávněný zájem na provozu webu",
    "Podle pravidel GitHubu; my k logům nemáme přístup a nic dalšího neukládáme",
  ],
  [
    "Kontakt e-mailem nebo telefonem",
    "Jméno, e-mail, telefon, obsah zprávy",
    "Odpověď na dotaz, nabídka, jednání o zakázce",
    "b) jednání o smlouvě; f) oprávněný zájem na komunikaci",
    "Po dobu komunikace a jednání; u uzavřených smluv po dobu smlouvy a dále podle účetních a daňových předpisů (c)",
  ],
  [
    "Účet v aplikaci",
    "E-mail, jméno a příjmení, telefon (volitelně), hash hesla, role a členství v organizacích, nastavení, poslední přihlášení, Google ID (jen u propojených účtů)",
    "Přihlášení, oprávnění, provoz aplikace",
    "Pro zákazníka jako zpracovatel (zpravidla b) plnění smlouvy se zákazníkem)",
    "Po dobu existence účtu; účet maže zákazník nebo my na žádost",
  ],
  [
    "Přihlašovací relace",
    "Obnovovací tokeny s časem vytvoření a platnosti, IP adresa, user-agent",
    "Udržení přihlášení, odhlášení ze zařízení, ochrana účtu",
    "f) oprávněný zájem na bezpečnosti",
    "Přístupový token 15 minut, obnovovací token 7 dní",
  ],
  [
    "Auditní záznam",
    "Čas, uživatel (ID a e-mail), IP adresa, user-agent, akce, původní a nová hodnota (přihlášení, změny nastavení, zásahy do technologie, potvrzení alarmů, propojení s Google)",
    "Bezpečnost, dohledání zásahů do technologie, prokazování, řešení incidentů",
    "f) oprávněný zájem; u zásahů do technologie zákazníka též zpracování pro zákazníka",
    "Po dobu nezbytnou k těmto účelům, nejdéle 3 roky od zápisu",
  ],
  [
    "Přihlášení přes Google",
    "E-mail (s příznakem ověření), jméno, Google ID",
    "Přihlášení a ztotožnění uživatele",
    "f) oprávněný zájem na jednoduchém a bezpečném přihlášení, na váš podnět",
    "Po dobu propojení účtu (lze kdykoli zrušit, viz bod 9)",
  ],
  [
    "Čekající registrace",
    "E-mail, jméno z Google profilu, Google ID, IP adresa při registraci",
    "Umožnit přiřazení k organizaci; ochrana před hromadnými registracemi",
    "f) oprávněný zájem",
    "Nepřiřazený účet se po 30 dnech automaticky smaže",
  ],
  [
    "Upozornění (alarmy)",
    "Příjemci v notifikačních skupinách: jméno, e-mail, telefon, Telegram chat ID; log odeslaných zpráv s textem alarmu a stavem doručení; evidence počtu SMS",
    "Doručení upozornění o stavu technologie, kontrola doručení, vyúčtování SMS",
    "Pro zákazníka jako zpracovatel",
    "Příjemci po dobu, kterou nastaví zákazník; log odeslaných zpráv 90 dní",
  ],
  [
    "Zálohy databáze",
    "Kopie všech výše uvedených údajů",
    "Obnova po poruše",
    "f) oprávněný zájem; zároveň povinnost zabezpečení (čl. 32 GDPR)",
    "Denní záloha, uchování přibližně 7 dní",
  ],
];

export default function OchranaOsobnichUdaju() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24 noise-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 md:pt-8 md:pb-24">
        <article className="max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-primary-600"></div>
            <span className="font-mono text-xs tracking-widest uppercase text-primary-600">
              Účinnost od 1. 1. 2027
            </span>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-neutral-900 leading-tight tracking-tight mb-8">
            Zásady ochrany osobních údajů
          </h1>
          <p className={p}>
            Tyto zásady vysvětlují, jaké osobní údaje zpracováváme na webu{" "}
            <strong>unigrid.cz</strong> a v aplikaci <strong>Unigrid Telemetry</strong> na adrese{" "}
            <strong>telemetry.unigrid.cz</strong>, proč je zpracováváme, jak dlouho je uchováváme a
            jaká máte práva. Řídíme se nařízením (EU) 2016/679 (GDPR) a zákonem č. 110/2019 Sb., o
            zpracování osobních údajů.
          </p>

          <h2 className={h2}>1. Kdo jsme a jak nás kontaktovat</h2>
          <p className={p}>Správcem osobních údajů je:</p>
          <address className="not-italic text-neutral-700 leading-relaxed mb-4 border-l-2 border-primary-600 pl-4">
            <strong>Unigrid Solutions s.r.o.</strong>
            <br />
            Nové sady 988/2, 602 00 Brno
            <br />
            IČO 08899541, DIČ CZ08899541
            <br />
            E-mail: <a className={a} href="mailto:info@unigrid.cz">info@unigrid.cz</a>
            <br />
            Telefon: <a className={a} href="tel:+420733348366">+420 733 348 366</a>
          </address>
          <p className={p}>
            Pověřence pro ochranu osobních údajů jsme nejmenovali, protože nám to zákon neukládá.
            S čímkoli kolem osobních údajů se obracejte na e-mail výše.
          </p>

          <h2 className={h2}>2. Čeho se tyto zásady týkají</h2>
          <ul className={ul}>
            <li><strong>Web unigrid.cz</strong> – statická prezentace firmy.</li>
            <li>
              <strong>Aplikace Unigrid Telemetry</strong> na telemetry.unigrid.cz – instance, kterou
              provozujeme my.
            </li>
            <li><strong>Přihlášení přes Google</strong> do této aplikace.</li>
          </ul>
          <p className={p}>
            Netýkají se instalací Unigrid Telemetry, které si zákazník provozuje na vlastním
            serveru. Tam o zpracování údajů rozhoduje zákazník a platí jeho pravidla.
          </p>

          <h2 className={h2}>3. Kdo za údaje odpovídá: správce a zpracovatel</h2>
          <p className={p}>V aplikaci se potkávají dvě role. Vysvětlíme to prostě:</p>
          <p className={p}>
            <strong>Zákazník je správce, my jsme zpracovatel.</strong> Zákazník (obec, provozovatel,
            firma) si v aplikaci vede své stanice, měření, uživatele a příjemce upozornění. O tom, kdo
            bude mít účet, komu půjdou alarmy a jak dlouho se co uchová, rozhoduje zákazník. My tyto
            údaje zpracováváme jen na jeho pokyn a podle smlouvy, kterou s ním máme. Pokud jste
            uživatel nebo příjemce upozornění z organizace zákazníka a chcete uplatnit svá práva,
            obraťte se nejlépe na svou organizaci; rádi jí pomůžeme a požadavek vyřídíme s ní.
          </p>
          <p className={p}><strong>My jsme správce</strong> tam, kde o zpracování rozhodujeme sami:</p>
          <ul className={ul}>
            <li>bezpečnost provozu aplikace (přihlašovací relace, auditní záznamy, ochrana před zneužitím),</li>
            <li>účty čekající na přiřazení (přihlásíte se přes Google a zatím nepatříte do žádné organizace),</li>
            <li>komunikace se zájemci a zákazníky, kontakt přes web,</li>
            <li>zálohy naší instance.</li>
          </ul>

          <h2 className={h2}>4. Jaké údaje zpracováváme, proč a jak dlouho</h2>
          <p className={p}>
            Právní základy odkazují na čl. 6 odst. 1 GDPR: <strong>b)</strong> plnění smlouvy nebo
            jednání o ní, <strong>c)</strong> právní povinnost, <strong>f)</strong> oprávněný zájem.
            U údajů, které zpracováváme pro zákazníka jako zpracovatel, určuje právní základ a dobu
            uchování zákazník; uvádíme, co je v aplikaci nastaveno.
          </p>
          <div className="overflow-x-auto mb-6 border border-neutral-200 rounded-xl bg-white">
            <table className="w-full text-sm text-left min-w-[860px]">
              <thead className="bg-neutral-100 text-neutral-900 font-heading">
                <tr>
                  {["Situace", "Jaké údaje", "Proč", "Právní základ", "Jak dlouho"].map((t) => (
                    <th key={t} className="px-4 py-3 font-semibold">{t}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-neutral-600 align-top">
                {rows.map((r) => (
                  <tr key={r[0]} className="border-t border-neutral-200">
                    <td className="px-4 py-3 font-semibold text-neutral-900">{r[0]}</td>
                    <td className="px-4 py-3">{r[1]}</td>
                    <td className="px-4 py-3">{r[2]}</td>
                    <td className="px-4 py-3">{r[3]}</td>
                    <td className="px-4 py-3">{r[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={p}>
            Technická data ze stanic (měření, diagnostika modemu: síla signálu, operátor, spotřeba
            dat) nejsou osobní údaje. Měření uchováváme 2 roky, diagnostiku modemu 180 dní.
          </p>
          <p className={p}>
            Příjemce upozornění, který nemá vlastní účet, zadává do aplikace zákazník. Zákazník
            odpovídá za to, že má k jeho oslovení důvod a že ho informoval.
          </p>

          <h2 className={h2}>5. Komu údaje předáváme</h2>
          <p className={p}>
            Údaje neprodáváme a nepředáváme nikomu, kdo by je používal pro vlastní účely. Využíváme
            tyto dodavatele (zpracovatele), kteří údaje zpracovávají jen pro nás a podle našich
            pokynů:
          </p>
          <ul className={ul}>
            <li><strong>DigitalOcean, LLC</strong> – hosting serveru, na kterém běží naše instance Unigrid Telemetry (server v datovém centru v Evropské unii).</li>
            <li><strong>GitHub, Inc.</strong> – hosting webu unigrid.cz.</li>
            <li><strong>Google</strong> – přihlášení přes Google účet (podrobnosti v bodu 9). Samotné přihlášení u Googlu se řídí jeho vlastními zásadami ochrany soukromí.</li>
            <li><strong>Poskytovatel e-mailových služeb</strong> – odesílání pozvánek a upozornění e-mailem (v době účinnosti těchto zásad připravujeme nasazení služby Lettr).</li>
            <li><strong>Poskytovatel SMS</strong> – odesílání upozornění SMS (SMS Manager, nebo brána zákazníka podle jeho nastavení).</li>
            <li><strong>Telegram</strong> – jen pokud si zákazník zapne upozornění přes vlastního Telegram bota; pak se zprávy doručují přes Telegram podle jeho podmínek.</li>
          </ul>
          <p className={p}>
            <strong>Předávání mimo EU.</strong> Snažíme se zpracovávat údaje v Evropské unii. U
            přihlášení přes Google a u dodavatelů se sídlem v USA (Google, GitHub, DigitalOcean) může
            dojít k předání údajů do Spojených států. Tito dodavatelé se podle svých prohlášení řídí
            rámcem EU-U.S. Data Privacy Framework, na který se vztahuje rozhodnutí Evropské komise o
            odpovídající ochraně, a dále standardními smluvními doložkami schválenými Evropskou
            komisí (čl. 45 a 46 GDPR).
          </p>
          <p className={p}>Údaje můžeme předat také orgánům veřejné moci, pokud nám to ukládá zákon.</p>
          <p className={p}>
            Neprovádíme profilování ani automatizované rozhodování, které by vůči vám mělo právní
            účinky.
          </p>

          <h2 className={h2}>6. Cookies a úložiště prohlížeče</h2>
          <p className={p}>
            <strong>Web unigrid.cz</strong> nepoužívá žádné cookies, analytiku ani reklamní nástroje.
            Písma jsou součástí webu a nenačítají se od třetích stran.
          </p>
          <p className={p}>
            <strong>Aplikace Unigrid Telemetry</strong> používá jen to, co je technicky nutné
            k fungování:
          </p>
          <ul className={ul}>
            <li>v úložišti prohlížeče (localStorage): přihlašovací tokeny, stav sbaleného menu, zvolené rozložení dashboardu a poslední zobrazená verze aplikace,</li>
            <li>krátkodobé technické cookies (HttpOnly) při přihlášení přes Google, platné řádově minuty.</li>
          </ul>
          <p className={p}>
            Nic z toho neslouží ke sledování a nepotřebuje váš souhlas (§ 89 odst. 3 zákona
            č. 127/2005 Sb., o elektronických komunikacích). Žádnou analytiku, reklamu ani sledování
            napříč weby nepoužíváme. Údaje v localStorage můžete kdykoli smazat v nastavení
            prohlížeče; tím se odhlásíte.
          </p>

          <h2 className={h2}>7. Jak údaje chráníme</h2>
          <ul className={ul}>
            <li>Komunikace je šifrovaná (HTTPS/TLS). Stanice komunikují přes šifrovanou VPN.</li>
            <li>Hesla ukládáme jen jako hash (bcrypt); účet propojený s Google heslo nemá.</li>
            <li>Tajné údaje (např. přístupové klíče) jsou v databázi šifrované.</li>
            <li>Přístup řídí role a data organizací jsou od sebe oddělená.</li>
            <li>Vedeme auditní záznam a omezujeme počet pokusů o přihlášení i registrací z jedné adresy.</li>
            <li>Databázi denně zálohujeme.</li>
          </ul>
          <p className={p}>
            Pokud by přesto došlo k porušení zabezpečení, které by ohrozilo vaše práva, budeme
            postupovat podle čl. 33 a 34 GDPR: ohlásíme ho Úřadu pro ochranu osobních údajů a
            v případě vysokého rizika informujeme i vás a dotčeného zákazníka.
          </p>

          <h2 className={h2}>8. Vaše práva</h2>
          <p className={p}>Podle GDPR máte právo:</p>
          <ul className={ul}>
            <li>na <strong>přístup</strong> k údajům, které o vás máme (čl. 15),</li>
            <li>na <strong>opravu</strong> nepřesných údajů (čl. 16),</li>
            <li>na <strong>výmaz</strong> (čl. 17), pokud údaje už nepotřebujeme a nemusíme je uchovávat ze zákona,</li>
            <li>na <strong>omezení zpracování</strong> (čl. 18),</li>
            <li>na <strong>přenositelnost</strong> údajů, které jste nám poskytli (čl. 20),</li>
            <li>vznést <strong>námitku</strong> proti zpracování založenému na oprávněném zájmu (čl. 21),</li>
            <li><strong>odvolat souhlas</strong>, pokud bychom nějaké zpracování stavěli na souhlasu (dnes takové zpracování neprovádíme),</li>
            <li>
              podat <strong>stížnost</strong> u dozorového úřadu: Úřad pro ochranu osobních údajů,
              Pplk. Sochora 27, 170 00 Praha 7,{" "}
              <a className={a} href="https://www.uoou.gov.cz" rel="noopener noreferrer">www.uoou.gov.cz</a>,{" "}
              <a className={a} href="mailto:posta@uoou.gov.cz">posta@uoou.gov.cz</a>.
            </li>
          </ul>
          <p className={p}>
            Práva uplatníte e-mailem na <a className={a} href="mailto:info@unigrid.cz">info@unigrid.cz</a>.
            Odpovíme do jednoho měsíce; u složitých požadavků můžeme lhůtu prodloužit o další dva
            měsíce a dáme vám vědět. Abychom údaje nevydali nesprávné osobě, můžeme vás požádat
            o ověření totožnosti (nejjednodušeji z e-mailu, který je u účtu). Pokud se váš požadavek
            týká údajů, které vedeme pro zákazníka jako zpracovatel, předáme ho zákazníkovi a vyřídíme
            ho s ním.
          </p>

          <h2 className={h2}>9. Údaje z vašeho Google účtu</h2>
          <p className={p}>
            Do aplikace Unigrid Telemetry se můžete přihlásit Google účtem (OpenID Connect). Platí
            pro to tato pravidla:
          </p>
          <p className={p}>
            <strong>Co získáme.</strong> Z Googlu dostaneme jen vaši e-mailovou adresu (s informací,
            zda je ověřená), jméno a neměnný identifikátor účtu (Google ID). Nic dalšího nežádáme ani
            neukládáme: ne kalendář, kontakty, Disk, fotky ani profilový obrázek.
          </p>
          <p className={p}>
            <strong>K čemu to používáme.</strong> Výhradně k vašemu přihlášení a ztotožnění, tedy
            abychom poznali, že jste to vy, a spárovali vás s účtem v aplikaci. Pokud ještě nejste
            v žádné organizaci, vznikne čekající účet, který nevidí žádná data; nepřiřazený se po
            30 dnech sám smaže.
          </p>
          <p className={p}>
            <strong>Prohlášení o omezeném použití.</strong> Používání a předávání informací
            získaných z Google API je v souladu se zásadami{" "}
            <a className={a} href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener noreferrer">
              Google API Services User Data Policy
            </a>
            , včetně požadavků na omezené použití (Limited Use). Konkrétně:
          </p>
          <ul className={ul}>
            <li>údaje z Googlu používáme jen k přihlášení a ztotožnění uživatele,</li>
            <li>nepředáváme je třetím stranám s výjimkou zpracovatelů nezbytných k provozu aplikace (hosting), případů vyžadovaných zákonem nebo případů, kdy k tomu dáte souhlas,</li>
            <li>nepoužíváme je k reklamě, ke stanovení bonity ani k trénování modelů umělé inteligence,</li>
            <li>lidé u nás tyto údaje nečtou, s výjimkou řešení bezpečnostních incidentů, plnění zákonných povinností nebo situací, kdy nás o to sami požádáte.</li>
          </ul>
          <p className={p}><strong>Jak propojení zrušit.</strong></p>
          <ul className={ul}>
            <li>V aplikaci: <strong>Můj účet → Odpojit Google</strong>. Google ID se z účtu smaže; pro další přihlášení je potřeba heslo.</li>
            <li>V Google účtu: oprávnění pro aplikaci Unigrid Telemetry odeberete na myaccount.google.com v části Zabezpečení → Připojení k aplikacím a službám třetích stran.</li>
            <li>Smazání celého účtu: napište na <a className={a} href="mailto:info@unigrid.cz">info@unigrid.cz</a>, nebo požádejte správce ve své organizaci.</li>
          </ul>

          <h2 className={h2}>10. Změny těchto zásad</h2>
          <p className={p}>
            Zásady můžeme upravit, když změníme aplikaci, dodavatele nebo to bude vyžadovat zákon.
            Aktuální znění je vždy na unigrid.cz/ochrana-osobnich-udaju. O podstatných změnách
            informujeme uživatele aplikace v ní nebo e-mailem.
          </p>
          <p className={p}>Tyto zásady jsou účinné od <strong>1. 1. 2027</strong>.</p>
        </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
