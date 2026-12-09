import { CORE_SERVICES } from '../data/content';

interface ServicesLedgerProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesLedger({ onSelectService }: ServicesLedgerProps) {
  return (
    <section
      id="palvelut"
      className="w-full border-b border-hairline bg-surface py-14 sm:py-16 lg:py-20"
    >
      <div className="flex w-full flex-col gap-10 px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[660px] flex-col gap-2.5">
            <h2 className="font-display text-[clamp(1.5625rem,2.4vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink">
              Sähkönjakelun kokonaisvaltainen ylläpito
            </h2>
            <p className="max-w-[62ch] text-[0.96875rem] leading-relaxed text-slate">
              Keskijännite- ja pienjänniteverkkojen määräaikaishuollot,
              analytiikka ja modernisointi yhdeltä riippumattomalta kumppanilta.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectService('Muuntamohuolto')}
            className="whitespace-nowrap border-b border-accent pb-0.5 text-sm font-semibold text-accent transition-opacity hover:opacity-80 cursor-pointer"
          >
            Pyydä palvelukartoitus
          </button>
        </div>

        <div className="grid w-full grid-cols-1 border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
          {CORE_SERVICES.map((service, idx) => (
            <article
              key={service.name}
              className={[
                'flex min-w-0 flex-col gap-3 border-hairline py-6 sm:p-7 lg:py-7',
                idx !== CORE_SERVICES.length - 1 ? 'border-b lg:border-b-0' : '',
                idx < 2 ? 'sm:border-b lg:border-b-0' : 'sm:border-b-0',
                idx % 2 === 0 ? 'sm:border-r sm:pl-0' : 'sm:pr-0',
                idx === 0 ? 'lg:pl-0 lg:pr-7 lg:border-r' : '',
                idx === 1 ? 'lg:px-7 lg:border-r' : '',
                idx === 2 ? 'lg:px-7 lg:border-r' : '',
                idx === 3 ? 'lg:pl-7 lg:pr-0 lg:border-r-0' : '',
              ].join(' ')}
            >
              <span className="text-xs font-semibold text-accent">
                {service.category}
              </span>
              <h3 className="font-display text-[1.1875rem] font-bold leading-snug text-ink">
                {service.name}
              </h3>
              <p className="max-w-[44ch] text-sm leading-relaxed text-slate">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
