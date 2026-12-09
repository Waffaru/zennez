import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { LIFECYCLE_STEPS } from '../data/content';

interface ProcedureDialogProps {
  open: boolean;
  onClose: () => void;
  onRequestSurvey: () => void;
}

export function ProcedureDialog({
  open,
  onClose,
  onRequestSurvey,
}: ProcedureDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/55" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[600px] -translate-x-1/2 -translate-y-1/2 flex-col gap-5 overflow-y-auto border border-hairline border-t-[3px] border-t-accent bg-surface p-6 shadow-xl sm:p-8"
          aria-describedby={undefined}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-accent">
                SFS 6002 -mukainen ennakkohuolto
              </span>
              <Dialog.Title className="font-display text-xl font-bold text-ink">
                Yhden käyttökatkon menettelytapa
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Sulje ikkuna"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-hairline text-ink transition-colors hover:border-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          <ol className="divide-y divide-hairline-soft border-t border-hairline">
            {LIFECYCLE_STEPS.map((step) => (
              <li key={step.num} className="flex gap-4 py-4">
                <span
                  className="w-6 shrink-0 pt-0.5 font-mono text-[0.8125rem] font-semibold text-accent"
                  aria-hidden="true"
                >
                  {step.num}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-[0.9375rem] font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="text-[0.84375rem] leading-relaxed text-slate">
                    {step.procedureDetail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap justify-end gap-3">
            <Dialog.Close asChild>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-sm border border-border-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink cursor-pointer"
              >
                Sulje
              </button>
            </Dialog.Close>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSurvey();
              }}
              className="inline-flex items-center justify-center rounded-sm border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent-hover hover:bg-accent-hover cursor-pointer"
            >
              Pyydä kartoitus
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
