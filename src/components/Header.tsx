import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/content';

interface HeaderProps {
  onRequestSurvey: () => void;
}

export function Header({ onRequestSurvey }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline bg-surface">
      <div className="w-full bg-dark-surface text-dark-muted">
        <div className="flex w-full items-center justify-between gap-4 px-5 py-2 text-xs sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
          <p className="hidden truncate md:block">
            Sähkönjakelulaitteiston huolto ja ylläpito
          </p>
          <div className="flex w-full items-center justify-between gap-4 md:w-auto md:justify-end md:gap-6">
            <span className="hidden whitespace-nowrap text-dark-subtle sm:inline">
              Ma–Pe 8–18, La 10–16
            </span>
            <a
              href="tel:+358444350401"
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              <span className="font-mono font-semibold text-white">
                044 435 0401
              </span>
            </a>
            <a
              href="mailto:info@zennez.fi"
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              info@zennez.fi
            </a>
          </div>
        </div>
      </div>

      <div className="flex w-full items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <a
          href="#alku"
          className="flex shrink-0 items-center"
          aria-label="Zennez Group Oy etusivu"
        >
          <img
            src="/logos/zennez-logo.png"
            alt="Zennez"
            className="h-7 w-auto sm:h-8"
          />
        </a>

        <nav
          className="hidden items-center gap-6 lg:flex xl:gap-8"
          aria-label="Päänavigaatio"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-slate transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onRequestSurvey}
          className="hidden shrink-0 whitespace-nowrap rounded-sm border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent-hover hover:bg-accent-hover lg:inline-flex lg:items-center lg:justify-center cursor-pointer"
        >
          Pyydä kartoitus
        </button>

        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-hairline text-ink transition-colors hover:border-ink lg:hidden cursor-pointer"
              aria-label="Avaa valikko"
            >
              <Menu className="h-5 w-5" />
            </button>
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/50 lg:hidden" />
            <Dialog.Content
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col border-l border-hairline bg-surface p-6 shadow-xl lg:hidden"
              aria-describedby={undefined}
            >
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <Dialog.Title className="font-display text-lg font-bold tracking-[-0.02em] text-ink">
                  Valikko
                </Dialog.Title>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-hairline text-ink hover:border-ink cursor-pointer"
                    aria-label="Sulje valikko"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </Dialog.Close>
              </div>

              <nav
                className="flex flex-col divide-y divide-hairline-soft py-2"
                aria-label="Mobiilinavigaatio"
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-3.5 text-base font-medium text-ink transition-colors hover:text-accent"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-4 border-t border-hairline pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onRequestSurvey();
                  }}
                  className="inline-flex w-full items-center justify-center rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover cursor-pointer"
                >
                  Pyydä kartoitus
                </button>
                <a
                  href="tel:+358444350401"
                  className="text-center text-xs text-slate"
                >
                  Ma–Pe 8–18, La 10–16:{' '}
                  <span className="font-mono font-semibold text-ink">
                    044 435 0401
                  </span>
                </a>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
