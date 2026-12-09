interface CredentialItem {
  id: string;
  label?: string;
  src: string;
  alt: string;
  title: string;
  sizeClass: string;
  rounded?: boolean;
}

const CREDENTIALS: CredentialItem[] = [
  {
    id: 'luotettava-kumppani',
    src: '/logos/luotettava-kumppani.jpg',
    alt: 'Vastuu Group Luotettava Kumppani',
    title: 'Vastuu Group — Luotettava Kumppani',
    sizeClass: 'h-7 sm:h-8 w-auto',
    rounded: true,
  },
  {
    id: 'avainlippu',
    src: '/logos/avainlippu.png',
    alt: 'Avainlippu Suomalaista palvelua',
    title: 'Avainlippu — Suomalaista palvelua',
    sizeClass: 'h-8 sm:h-9 w-auto',
  },
  {
    id: 's1',
    label: 'Sähköpätevyys S1',
    src: '/logos/s1-badge.svg',
    alt: 'Sähköpätevyys S1',
    title: 'Sähköpätevyys S1 — Kaikki sähkö- ja käyttötöiden oikeudet',
    sizeClass: 'h-8 w-8',
  },
  {
    id: 'ak',
    label: 'AK-pätevyys',
    src: '/logos/ak-badge.svg',
    alt: 'AK-pätevyys',
    title: 'AK — Sähköalan erityispätevyys',
    sizeClass: 'h-8 w-8',
  },
];

export function CredentialsStrip() {
  return (
    <section
      aria-label="Pätevyydet ja vastuullisuus"
      className="w-full border-t border-hairline bg-surface py-6 sm:py-7"
    >
      <div className="flex w-full flex-col items-start justify-between gap-5 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-10 lg:px-12 xl:px-16 2xl:px-24">
        <p className="shrink-0 text-xs font-medium text-slate">
          Pätevyydet ja vastuullisuus
        </p>

        <ul className="flex flex-wrap items-center gap-x-8 gap-y-4 sm:gap-x-10">
          {CREDENTIALS.map((item) => (
            <li
              key={item.id}
              title={item.title}
              className="group flex items-center gap-2.5"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className={[
                  item.sizeClass,
                  'shrink-0 object-contain grayscale opacity-75 transition duration-200 group-hover:grayscale-0 group-hover:opacity-100',
                  item.rounded ? 'rounded-[2px]' : '',
                ].join(' ')}
              />
              {item.label && (
                <span className="text-xs font-medium text-ink-secondary">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
