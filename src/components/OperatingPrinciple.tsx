import { PRINCIPLES } from '../data/content';

export function OperatingPrinciple() {
  return (
    <section
      id="toimintaperiaate"
      className="w-full border-b border-hairline bg-surface py-14 sm:py-16 lg:py-20"
    >
      <div className="grid w-full grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 xl:gap-16 xl:px-16 2xl:px-24">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
          <h2 className="font-display text-[clamp(1.5625rem,2.4vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink">
            Miksi kriittinen sähköverkko vaatii ennakoivaa asiantuntijaa?
          </h2>
          <p className="max-w-[54ch] text-[0.96875rem] leading-relaxed text-slate">
            Sähköverkon odottamaton vikaantuminen voi pysäyttää koko
            tuotantolaitoksen. Säännöllisellä huollolla ja mittauksilla
            vältetään kalliit yllätykset ja varmistetaan häiriötön
            sähkönsyöttö.
          </p>

          <div className="flex flex-col gap-2 border-l-[3px] border-l-accent bg-ground px-6 py-5">
            <p className="font-display text-lg font-bold leading-snug text-ink">
              Kartoituksesta toimivaan ennakkohuoltosuunnitelmaan
            </p>
            <p className="text-[0.84375rem] leading-relaxed text-slate">
              Turvallisuusanalyysi, elinkaarianalyysi ja kriittisyyskartoitus
              antavat selkeän kuvan laitteiston nykytilasta ja auttavat
              ajoittamaan huollot hallitusti.
            </p>
          </div>
        </div>

        <ul className="min-w-0 divide-y divide-hairline border-t border-ink lg:col-span-7">
          {PRINCIPLES.map((item) => (
            <li key={item.name} className="flex flex-col gap-1.5 py-6">
              <h3 className="font-display text-[1.1875rem] font-bold leading-snug text-ink">
                {item.name}
              </h3>
              <p className="max-w-[62ch] text-[0.9375rem] leading-relaxed text-slate">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
