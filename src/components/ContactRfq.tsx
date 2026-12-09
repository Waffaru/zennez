import { FormEvent, useState } from 'react';
import { CONTACTS, RFQ_SERVICES } from '../data/content';

interface ContactRfqProps {
  selectedServices: string[];
  onToggleService: (service: string) => void;
}

interface FormState {
  name: string;
  company: string;
  phone: string;
  email: string;
  details: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  company: '',
  phone: '',
  email: '',
  details: '',
};

export function ContactRfq({
  selectedServices,
  onToggleService,
}: ContactRfqProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.company.trim() ||
      !form.phone.trim() ||
      !form.email.trim()
    ) {
      setError('Täytä kaikki pakolliset yhteystietokentät ennen lähettämistä.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
    setError(null);
  };

  return (
    <section id="yhteydenotto" className="w-full bg-ground py-14 sm:py-16 lg:py-20">
      <div className="grid w-full grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 xl:gap-16 xl:px-16 2xl:px-24">
        <div className="flex min-w-0 flex-col gap-7 lg:col-span-5">
          <div className="flex flex-col gap-2.5">
            <h2 className="font-display text-[clamp(1.5625rem,2.4vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink">
              Pyydä kartoitus tai sovi huoltoajankohta
            </h2>
            <p className="max-w-[52ch] text-[0.96875rem] leading-relaxed text-slate">
              Vastaamme yhteydenottoihin viimeistään seuraavana arkipäivänä.
              Kiireellisissä vikatilanteissa päivystyksemme palvelee ympäri
              vuorokauden.
            </p>
          </div>

          <ul
            className="divide-y divide-hairline border-t border-ink"
            aria-label="Vastuuhenkilöt"
          >
            {CONTACTS.map((person) => (
              <li
                key={person.email}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="font-display text-[0.9375rem] font-bold text-ink">
                    {person.name}
                  </span>
                  <span className="text-[0.8125rem] text-slate">
                    {person.role}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 sm:items-end">
                  <a
                    href={person.phoneHref}
                    className="font-mono text-[0.8125rem] font-semibold text-accent hover:underline"
                  >
                    {person.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${person.email}`}
                    className="text-[0.8125rem] text-slate hover:underline"
                  >
                    {person.email}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 border border-hairline bg-surface p-6 sm:p-9 lg:col-span-7">
          {submitted ? (
            <div
              className="flex flex-col gap-3.5 border-l-[3px] border-l-accent bg-accent-tint p-6"
              role="status"
              aria-live="polite"
            >
              <h3 className="font-display text-lg font-bold text-ink">
                Tarjouspyyntö vastaanotettu
              </h3>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Kiitos, {form.name} ({form.company}). Palaamme asiaan
                viimeistään seuraavana arkipäivänä numerosta{' '}
                <span className="font-mono">044 435 0401</span> tai osoitteesta{' '}
                info@zennez.fi. Valitut palvelut:{' '}
                {selectedServices.length > 0
                  ? selectedServices.join(', ')
                  : 'Yleinen kartoitus'}
                .
              </p>
              <div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center rounded-sm border border-border-strong bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink cursor-pointer"
                >
                  Tee uusi pyyntö
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-5.5"
            >
              <h3 className="font-display text-xl font-bold text-ink">
                Mitä palveluita tarpeesi koskee?
              </h3>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Valitse tarvittavat palvelut"
              >
                {RFQ_SERVICES.map((service) => {
                  const active = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onToggleService(service)}
                      className={[
                        'rounded-sm border px-3.5 py-2 text-[0.8125rem] transition-colors cursor-pointer',
                        active
                          ? 'border-accent bg-accent font-semibold text-white'
                          : 'border-hairline bg-ground font-medium text-ink-secondary hover:border-accent',
                      ].join(' ')}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="rfq-name"
                    className="text-xs font-semibold text-ink-secondary"
                  >
                    Nimi *
                  </label>
                  <input
                    id="rfq-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Matti Meikäläinen"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full rounded-sm border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="rfq-company"
                    className="text-xs font-semibold text-ink-secondary"
                  >
                    Yritys *
                  </label>
                  <input
                    id="rfq-company"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder="Teollisuus Oy"
                    value={form.company}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, company: e.target.value }))
                    }
                    className="w-full rounded-sm border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="rfq-phone"
                    className="text-xs font-semibold text-ink-secondary"
                  >
                    Puhelinnumero *
                  </label>
                  <input
                    id="rfq-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="040 123 4567"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="w-full rounded-sm border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="rfq-email"
                    className="text-xs font-semibold text-ink-secondary"
                  >
                    Sähköposti *
                  </label>
                  <input
                    id="rfq-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="matti@yritys.fi"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full rounded-sm border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="rfq-details"
                  className="text-xs font-semibold text-ink-secondary"
                >
                  Kohteen tiedot ja toivottu huoltoajankohta
                </label>
                <textarea
                  id="rfq-details"
                  name="details"
                  placeholder="Kerro lyhyesti muuntamon tyypistä, sijainnista tai toivotusta huoltoseisokin ajankohdasta."
                  value={form.details}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, details: e.target.value }))
                  }
                  className="min-h-24 w-full resize-y rounded-sm border border-border-strong bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15"
                />
              </div>

              {error && (
                <p className="text-xs font-medium text-[#9A2B1C]" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-sm border border-accent bg-accent px-6 py-3.5 text-[0.9375rem] font-semibold text-white transition-colors hover:border-accent-hover hover:bg-accent-hover cursor-pointer"
              >
                Lähetä tarjouspyyntö
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
