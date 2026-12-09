import { DIAGNOSTIC_ITEMS } from '../data/content';

interface StatutoryDiagnosticsProps {
  onRequestStatutory: () => void;
}

export function StatutoryDiagnostics({
  onRequestStatutory,
}: StatutoryDiagnosticsProps) {
  return (
    <section
      id="kaytonjohto"
      className="w-full border-b border-hairline bg-ground py-14 sm:py-16 lg:py-20"
    >
      <div className="flex w-full flex-col gap-10 px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[680px] flex-col gap-2.5">
            <p className="text-xs font-semibold text-accent">
              Sähköturvallisuuslaki 1135/2016, yli 1000 kVA ja 1000 V kohteet
            </p>
            <h2 className="font-display text-[clamp(1.5625rem,2.4vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink">
              Lakisääteinen käytönjohto ja asiantuntijamittaukset
            </h2>
          </div>

          <div className="flex flex-col gap-1 lg:items-end">
            <span className="text-xs font-medium text-slate">
              Merkkiriippumaton huolto
            </span>
            <span className="font-display text-sm font-semibold text-ink">
              Keskijännite- ja pienjännitelaitteistot
            </span>
          </div>
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-8 border-l-4 border-l-accent bg-dark-surface px-6 py-7 sm:px-10 sm:py-9 lg:flex-row lg:items-center lg:gap-12">
          <div className="flex max-w-[780px] flex-col gap-3.5">
            <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.02em] text-white sm:text-2xl">
              Ulkoista käytönjohtajan lakisääteinen vastuu Zennezille
            </h3>
            <p className="text-[0.9375rem] leading-relaxed text-dark-muted">
              Käytönjohtosopimuksella huolehdimme, että käytönjohtokohteidemme
              sähkölaitteistot ovat lakien ja asetusten mukaisia. Kannamme
              vastuun sähkölaitteistojen käynninaikaisesta tarkastuksesta ja
              tuemme huollon ja kunnossapidon suunnittelussa.
            </p>
            <ul className="flex flex-wrap gap-x-7 gap-y-2 pt-1 text-[0.8125rem] text-dark-subtle">
              <li>Selkeä sopimus jokaiseen kohteeseen</li>
              <li>Säännölliset käynninaikaiset tarkastukset</li>
              <li>Kunnossapito-ohjelma tarvittaessa</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onRequestStatutory}
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-sm border border-accent bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-accent-hover hover:bg-accent-hover cursor-pointer"
          >
            Kysy käytönjohtosopimusta
          </button>
        </div>

        <div
          id="mittaukset"
          className="grid w-full grid-cols-1 border border-hairline bg-surface md:grid-cols-2"
        >
          {DIAGNOSTIC_ITEMS.map((item, idx) => (
            <article
              key={item.name}
              className={[
                'flex min-w-0 flex-col gap-2 border-hairline p-6 sm:p-8',
                idx !== DIAGNOSTIC_ITEMS.length - 1
                  ? 'border-b md:border-b-0'
                  : '',
                idx < 2 ? 'md:border-b' : '',
                idx % 2 === 0 ? 'md:border-r' : '',
              ].join(' ')}
            >
              <span className="text-xs font-semibold text-accent">
                {item.tag}
              </span>
              <h3 className="font-display text-lg font-bold leading-snug text-ink">
                {item.name}
              </h3>
              <p className="max-w-[56ch] text-sm leading-relaxed text-slate">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
