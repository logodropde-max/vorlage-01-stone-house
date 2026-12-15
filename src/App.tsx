import { useState, type FormEvent } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";

const SOFT = [0.22, 1, 0.36, 1] as const;
const SEQUENCE: Variants = {
  exit: {},
  shown: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const PIECE: Variants = {
  exit: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: SOFT } },
};

/** Kleines, ruhiges Etikett oben: Diese Seite ist ein Muster. */
function MusterLabel() {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-2.5 z-50 flex justify-center">
      <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-bright/85 backdrop-blur-md">
        Muster
      </span>
    </div>
  );
}

/** Unbekannte Angaben bleiben sichtbar als Platzhalter. */
const Platzhalter = ({ children }: { children: string }) => (
  <span className="text-bright/45">[{children}]</span>
);

const feld =
  "w-full rounded-lg border border-white/12 bg-white/[0.03] px-4 py-3.5 text-[15px] text-bright placeholder:text-bright/30 outline-none transition-[border-color,background-color] duration-300 hover:border-white/25 focus:border-bright/70 focus:bg-white/[0.05]";
const etikett = "mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-bright/50";

function Kontakt() {
  const calm = useReducedMotion() ?? false;
  const [gesendet, setGesendet] = useState(false);
  const absenden = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGesendet(true);
  };

  return (
    <motion.section
      id="kontakt"
      aria-labelledby="kontakt-titel"
      className="relative scroll-mt-0 px-[clamp(20px,3.4vw,64px)] pt-[clamp(120px,20svh,240px)] pb-[clamp(100px,16svh,200px)]"
      variants={SEQUENCE}
      initial={calm ? false : "exit"}
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    >
      <div className="mx-auto grid max-w-[1320px] gap-16 md:grid-cols-[5fr_6fr] md:gap-[clamp(48px,7vw,128px)]">
        <div>
          <motion.span variants={PIECE} className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-bright/45">
            Kontakt
          </motion.span>
          <motion.h2
            id="kontakt-titel"
            variants={PIECE}
            className="mt-6 font-serif text-[clamp(48px,5.4vw,96px)] leading-[1.02] tracking-[-0.012em]"
          >
            Ein paar Tage
            <br />
            am Grat?
          </motion.h2>
          <motion.p variants={PIECE} className="mt-8 max-w-[38ch] text-base leading-relaxed text-bright/60">
            Schreiben Sie uns, wann Sie kommen möchten und mit wie vielen Personen. Wir melden uns mit
            freien Terminen und allem, was Sie für die Anreise wissen müssen.
          </motion.p>

          <motion.dl variants={SEQUENCE} className="mt-14 grid gap-7">
            {[
              { Icon: Mail, titel: "E-Mail", wert: <Platzhalter>E-Mail-Adresse</Platzhalter> },
              { Icon: Phone, titel: "Telefon", wert: <Platzhalter>Telefonnummer</Platzhalter> },
              { Icon: MapPin, titel: "Lage", wert: <>Isla Merivo, Westküste</> },
            ].map(({ Icon, titel, wert }) => (
              <motion.div key={titel} variants={PIECE} className="grid grid-cols-[34px_1fr] items-start gap-x-3.5">
                <Icon size={20} strokeWidth={1.3} className="row-span-2 mt-0.5 text-bright/40" aria-hidden />
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bright/40">{titel}</dt>
                <dd className="m-0 mt-1 text-[17px] text-bright/80">{wert}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        <motion.div variants={PIECE}>
          {gesendet ? (
            <div
              role="status"
              className="flex h-full min-h-[360px] flex-col justify-center rounded-xl border border-white/12 bg-white/[0.03] p-[clamp(28px,4vw,56px)]"
            >
              <Check size={28} strokeWidth={1.3} className="text-bright/70" aria-hidden />
              <p className="mt-6 font-serif text-[clamp(32px,3vw,48px)] leading-tight">Danke für Ihre Anfrage.</p>
              <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-bright/55">
                Dies ist eine Muster-Seite, deshalb wurde nichts versendet. Auf der fertigen Website kommt
                die Anfrage direkt im Postfach an.
              </p>
              <button
                type="button"
                onClick={() => setGesendet(false)}
                className="mt-8 self-start text-sm text-bright/70 underline decoration-white/30 underline-offset-4 transition-colors hover:text-bright hover:decoration-bright"
              >
                Formular wieder öffnen
              </button>
            </div>
          ) : (
            <form onSubmit={absenden} className="grid gap-6 sm:grid-cols-2">
              <label className="sm:col-span-1">
                <span className={etikett}>Name</span>
                <input className={feld} name="name" autoComplete="name" required />
              </label>
              <label className="sm:col-span-1">
                <span className={etikett}>E-Mail</span>
                <input className={feld} type="email" name="email" autoComplete="email" required />
              </label>
              <label>
                <span className={etikett}>Anreise</span>
                <input className={`${feld} [color-scheme:dark]`} type="date" name="anreise" />
              </label>
              <label>
                <span className={etikett}>Abreise</span>
                <input className={`${feld} [color-scheme:dark]`} type="date" name="abreise" />
              </label>
              <label className="sm:col-span-2">
                <span className={etikett}>Personen</span>
                <select className={`${feld} [color-scheme:dark]`} name="personen" defaultValue="2">
                  {["1", "2", "3", "4", "5", "6"].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === "1" ? "Person" : "Personen"}
                    </option>
                  ))}
                </select>
              </label>
              <label className="sm:col-span-2">
                <span className={etikett}>Nachricht</span>
                <textarea
                  className={`${feld} min-h-36 resize-y`}
                  name="nachricht"
                  placeholder="Fragen, Wünsche, Anlass der Reise"
                />
              </label>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 rounded-lg bg-gradient-to-b from-[#f8f3ec] to-[#ece4d8] px-6 py-3.5 text-[15px] font-medium text-[#16140f] transition-transform duration-300 hover:-translate-y-px focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-bright"
                >
                  Anfrage senden
                  <ArrowRight
                    size={16}
                    strokeWidth={1.6}
                    className="transition-transform duration-500 group-hover:translate-x-[3px]"
                    aria-hidden
                  />
                </button>
                <p className="text-[13px] leading-snug text-bright/40">
                  Mit dem Senden stimmen Sie der{" "}
                  <a href="datenschutz.html" className="underline decoration-white/25 underline-offset-2 hover:text-bright/70">
                    Datenschutzerklärung
                  </a>{" "}
                  zu.
                </p>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.08] px-[clamp(20px,3.4vw,64px)] pt-14 pb-[calc(env(safe-area-inset-bottom,0px)+40px)]">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="block text-xs font-semibold uppercase tracking-[0.22em]">Haus Kalmora</span>
          <span className="mt-2 block text-sm text-bright/45">Ferienhaus aus Stein, Schatten und Luft</span>
        </div>
        <nav aria-label="Rechtliches" className="flex gap-7 text-sm text-bright/55">
          <a href="impressum.html" className="transition-colors hover:text-bright">Impressum</a>
          <a href="datenschutz.html" className="transition-colors hover:text-bright">Datenschutz</a>
        </nav>
      </div>
      <p className="mx-auto mt-12 max-w-[1320px] text-[11px] tracking-[0.04em] text-bright/30">
        Haus Kalmora und Isla Merivo sind erfunden. Vorlage von ERGUN.
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <MusterLabel />
      <main>
        <StoneHouseScrollHero />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}
