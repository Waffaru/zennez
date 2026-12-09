import { Check } from 'lucide-react';
import { LIFECYCLE_STEPS } from '../data/content';

interface HeroProps {
  onRequestPlan: () => void;
  onOpenProcedure: () => void;
}

export function Hero({ onRequestPlan, onOpenProcedure }: HeroProps) {
  return (
    <section
      id="alku"
      className="w-full border-b border-hairline bg-ground py-12 sm:py-16 lg:py-18 2xl:py-22"
    >
      <div className="grid w-full grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 xl:gap-16 xl:px-16 2xl:px-24">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
          <h1 className="max-w-[22ch] font-display text-[clamp(1.875rem,3.6vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink">
            Ennakoivaa sähkötekniikkaa, joka turvaa teollisuuden toiminnan.
          </h1>
          <p className="max-w-[60ch] text-base leading-relaxed text-slate sm:text-[1.0625rem]">
            Zennez on sähköalan teknisten asiantuntijoiden perustama ja omistama
            riippumaton huoltoyhtiö. Huolehdimme sähkönjakelulaitteistojen,
            muuntamoiden ja suojareleiden toimintavarmuudesta sekä lakisääteisestä
            turvallisuudesta koko Suomessa.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={onRequestPlan}
              className="inline-flex items-center justify-center rounded-sm border border-accent bg-accent px-6 py-3.5 text-[0.9375rem] font-semibold text-white transition-colors hover:border-accent-hover hover:bg-accent-hover cursor-pointer"
            >
              Pyydä huoltosuunnitelma
            </button>
            <a
              href="#palvelut"
              className="inline-flex items-center justify-center rounded-sm border border-border-strong bg-surface px-6 py-3.5 text-[0.9375rem] font-semibold text-ink transition-colors hover:border-ink hover:bg-surface-subtle"
            >
              Tutustu palveluihin
            </a>
          </div>

          <ul
            className="grid grid-cols-1 gap-x-8 gap-y-3 border-t border-hairline pt-6 sm:grid-cols-2"
            aria-label="Keskeiset vahvuudet"
          >
            <li className="flex items-center gap-2 text-sm font-medium text-ink-secondary">
              <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
              <span>Yhden käyttökatkon muuntamohuolto</span>
            </li>
            <li className="flex items-center gap-2 text-sm font-medium text-ink-secondary">
              <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
              <span>SETI-akkreditoitu SFS 6002 -koulutus</span>
            </li>
            <li className="flex items-center gap-2 text-sm font-medium text-ink-secondary">
              <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
              <span>Kattavat tarkastus- ja koestuspöytäkirjat</span>
            </li>
            <li className="flex items-center gap-2 text-sm font-medium text-ink-secondary">
              <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
              <span>Merkkiriippumaton huolto</span>
            </li>
          </ul>
        </div>

        <aside
          className="min-w-0 overflow-hidden border border-hairline border-t-[3px] border-t-accent bg-surface lg:col-span-5"
          aria-label="Sähköverkon ennakkohuollon vaiheet"
        >
          <figure className="relative m-0 border-b border-hairline bg-dark-surface">
            <img
              src="/images/substation-hero.jpg"
              alt="Teollisuuden 20 kV keskijännitekojeisto ja suojareleet sähköasemalla"
              className="block aspect-[21/9] max-h-[260px] w-full object-cover object-left"
              loading="eager"
            />
          </figure>

          <div className="flex items-baseline justify-between gap-3 border-b border-hairline-soft px-5 pb-3.5 pt-5 sm:px-7">
            <h2 className="font-display text-lg font-bold text-ink sm:text-[1.1875rem]">
              Sähköverkon ennakkohuolto
            </h2>
            <span className="shrink-0 whitespace-nowrap text-xs font-semibold text-accent">
              3 vaihetta
            </span>
          </div>

          <ol className="divide-y divide-hairline-soft px-5 py-1 sm:px-7">
            {LIFECYCLE_STEPS.map((step) => (
              <li key={step.num} className="flex items-start gap-4 py-3.5">
                <span
                  className="w-6 shrink-0 pt-0.5 font-mono text-[0.8125rem] font-semibold text-accent"
                  aria-hidden="true"
                >
                  {step.num}
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <h3 className="font-display text-[0.9375rem] font-bold leading-snug text-ink">
                    {step.title}
                  </h3>
                  <p className="text-[0.84375rem] leading-relaxed text-slate">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-hairline-soft bg-surface-subtle px-5 py-3.5 text-xs text-slate sm:px-7">
            <span>Turvallisuusanalyysit ja ennakkohuoltosuunnitelmat</span>
            <button
              type="button"
              onClick={onOpenProcedure}
              className="whitespace-nowrap border-b border-accent pb-0.5 text-xs font-semibold text-accent transition-opacity hover:opacity-80 cursor-pointer"
            >
              Lue menettelytapa
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
