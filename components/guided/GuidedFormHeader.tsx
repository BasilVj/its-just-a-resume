import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import type { DraftStatus } from "@/types/guided-resume";

type GuidedFormHeaderProps = {
  draftStatus: DraftStatus;
  onSaveAndExit: () => void;
};

export const GuidedFormHeader = ({
  draftStatus,
  onSaveAndExit,
}: GuidedFormHeaderProps) => {
  return (
    <header className="z-20 flex w-full items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-6">
      <Button
        type="button"
        variant="ghost"
        onClick={onSaveAndExit}
        className="h-auto gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900"
      >
        <ArrowLeft className="text-neutral-400" />
        Save & Exit
        <Kbd className="ml-1 hidden h-auto min-w-0 rounded bg-neutral-200/70 px-2 py-0.5 font-mono text-[11px] text-neutral-600 sm:inline-flex">
          Esc
        </Kbd>
      </Button>

      <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white px-3 py-1.5 font-mono text-xs text-neutral-500 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <span className="relative flex size-2">
          {draftStatus === "saving" ? (
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          ) : null}
          <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
        </span>
        <span>
          {draftStatus === "saving" ? "Saving changes..." : "Saved to draft"}
        </span>
      </div>
    </header>
  );
}
