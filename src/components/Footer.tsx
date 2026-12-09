import { CONTACTS } from '../data/content';

export function Footer() {
  return (
    <footer className="w-full bg-dark-surface py-14 text-dark-muted">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <img
              src="/logos/zennez-logo-light.png"
              alt="Zennez Group Oy"
              className="h-6 w-auto self-start"
            />
            <p className="max-w-[36ch] text-sm leading-relaxed text-dark-subtle">
              Sähkönjakelujärjestelmien ylläpitoon ja huoltoon erikoistunut
              riippumaton suomalainen asiantuntijayritys.
            </p>
            <span className="font-mono text-xs text-dark-caption">
              Y-tunnus 2910057-4
            </span>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <h2 className="font-display text-sm font-bold text-white">
              Henkilöstö
            </h2>
            <ul className="flex flex-col gap-2.5 text-[0.8125rem]">
              {[CONTACTS[2], CONTACTS[0], CONTACTS[1]].map((person) => (
                <li
                  key={person.email}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 max-w-[420px]"
                >
                  <span>
                    {person.name}, {person.role}
                  </span>
                  <a
                    href={person.phoneHref}
                    className="font-mono text-xs text-white hover:underline"
                  >
                    {person.phoneDisplay}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-3">
            <h2 className="font-display text-sm font-bold text-white">
              Toimipisteet
            </h2>
            <div className="flex flex-col gap-3 text-[0.8125rem]">
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold text-white">
                  Käyntiosoite ja huoltoverstas
                </span>
                <span className="text-dark-subtle">
                  Vaittintie 15 B 2, 33960 Pirkkala
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold text-white">Postiosoite</span>
                <span className="text-dark-subtle">
                  Sastamalantie 2672, 38420 Sastamala
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dark-hairline pt-5 text-xs text-dark-caption">
          <span>© 2026 Zennez Group Oy. Kaikki oikeudet pidätetään.</span>
          <span>
            SFS 6002 -standardoitu sähköturvallisuus ja laadunvarmistus
          </span>
        </div>
      </div>
    </footer>
  );
}
