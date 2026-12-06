import type { JSX } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type GuidedFormStepperMeta = {
  code: string;
  section: string;
  continueLabel: string;
};

type GuidedFormStepperProps = {
  step: number;
  isLast: boolean;
  meta: GuidedFormStepperMeta;
  onBack: () => void;
  onSkip: () => void;
  onContinue: () => void;
  renderStep: (step: number) => JSX.Element | null;
};

export function GuidedFormStepper({
  step,
  isLast,
  meta,
  onBack,
  onSkip,
  onContinue,
  renderStep,
}: GuidedFormStepperProps) {
  return (
    <main className="flex w-full flex-1 justify-center overflow-y-auto px-3 py-4 sm:px-6 md:py-6">
      <div className="m-auto flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <section className="p-5 sm:p-8 md:p-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-md bg-neutral-100 px-2.5 py-1 font-mono text-xs font-medium text-neutral-700">
            <span>Section {meta.code}</span>
            <span className="text-neutral-300">•</span>
            <span>{meta.section}</span>
          </div>
          {renderStep(step)}
        </section>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200/80 bg-neutral-50/70 px-4 py-4 sm:px-8 sm:py-5">
          <div>
            {step > 1 ? (
              <Button
                type="button"
                variant="ghost"
                onClick={onBack}
                className="inline-flex h-auto items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium leading-none text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900"
              >
                <ArrowLeft className="size-4" />
                Back
              </Button>
            ) : null}
          </div>

          <div className="flex items-center gap-5">
            {isLast ? null : (
              <Button
                type="button"
                variant="ghost"
                onClick={onSkip}
                className="h-auto px-0 text-xs font-medium text-neutral-500 hover:bg-transparent hover:text-neutral-800"
              >
                Skip Section
              </Button>
            )}
            <Button
              type="button"
              onClick={onContinue}
              className={
                isLast
                  ? "h-auto gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-medium text-white shadow-[0_2px_12px_rgba(16,185,129,0.3)] hover:bg-emerald-500"
                  : "h-auto gap-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] hover:bg-black"
              }
            >
              {meta.continueLabel}
              {isLast ? <ArrowUpRight /> : <ArrowRight />}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
