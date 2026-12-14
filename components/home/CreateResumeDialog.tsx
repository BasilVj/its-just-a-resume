"use client";

import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CirclePlus,
  LayoutTemplate,
  Terminal,
  Upload,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { newResume, saveResume } from "@/lib/resumeLibrary/storage";

type CreateResumeDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImport: () => void;
};

export const CreateResumeDialog = ({
  open,
  onOpenChange,
  onImport,
}: CreateResumeDialogProps) => {
  const router = useRouter();

  const startGuidedFlow = () => {
    const resume = newResume("form");
    saveResume(resume);
    onOpenChange(false);
    router.push(`/resume/form?id=${resume.id}`);
  };

  const startLatexFlow = () => {
    const resume = newResume("latex");
    saveResume(resume);
    onOpenChange(false);
    router.push(`/resume/latex?id=${resume.id}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-neutral-950/40 backdrop-blur-sm"
        className="flex max-h-[calc(100%-2rem)] w-full max-w-2xl flex-col gap-0 overflow-hidden rounded-3xl border border-neutral-200 bg-white p-0 text-foreground shadow-card-hover ring-0 duration-150 sm:max-w-2xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-neutral-100 px-6 py-5">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CirclePlus size={20} />
            </div>
            <div>
              <DialogTitle className="text-lg leading-tight font-bold text-foreground">
                Create a new resume
              </DialogTitle>
              <p className="mt-0.5 text-xs text-neutral-400">
                Choose your preferred authoring workflow
              </p>
            </div>
            <Badge className="ml-0 h-auto rounded-full border border-emerald-200/60 bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-700 sm:ml-2">
              Takes ~2 mins
            </Badge>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Kbd className="hidden h-auto min-w-0 rounded border border-neutral-200 bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] text-neutral-400 sm:inline-flex">
              Esc
            </Kbd>
            <DialogClose
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close modal"
                  className="size-8 rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                />
              }
            >
              <X size={20} />
            </DialogClose>
          </div>
        </div>
        <div className="flex flex-col gap-5 overflow-y-auto p-6">
          <DialogDescription className="text-sm text-neutral-600">
            How would you like to build this one? You can freely toggle between
            the visual form and raw LaTeX anytime.
          </DialogDescription>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <button
              type="button"
              onClick={startGuidedFlow}
              className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border-2 border-neutral-200/80 bg-neutral-50/70 p-5 text-left shadow-xs transition-all hover:border-emerald-500 hover:bg-emerald-50/40 hover:shadow-card"
            >
              <Badge className="absolute top-3 right-3 h-auto rounded-full border border-emerald-200 bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
                Recommended
              </Badge>
              <div>
                <div className="mb-3.5 flex size-11 items-center justify-center rounded-xl border border-neutral-200 bg-white text-foreground shadow-2xs transition-colors group-hover:border-emerald-300 group-hover:bg-brand">
                  <LayoutTemplate size={24} />
                </div>
                <h3 className="text-base font-bold text-foreground transition-colors group-hover:text-emerald-900">
                  Guided Form Flow
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                  Step-by-step wizard for structured resume building,
                  ATS-optimized with instant mathematical spacing and live
                  preview. No LaTeX knowledge needed.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-neutral-200/70 pt-3.5">
                <span className="text-xs font-semibold text-emerald-700">
                  Start Form Flow
                </span>
                <ArrowRight
                  size={18}
                  className="text-emerald-600 transition-transform group-hover:translate-x-1"
                />
              </div>
            </button>
            <button
              type="button"
              onClick={startLatexFlow}
              className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border-2 border-neutral-200/80 bg-neutral-50/70 p-5 text-left shadow-xs transition-all hover:border-neutral-900 hover:bg-neutral-100 hover:shadow-card"
            >
              <Badge className="absolute top-3 right-3 h-auto rounded-full border-transparent bg-neutral-200 px-2 py-0.5 font-mono text-[10px] font-semibold text-neutral-700">
                Power Users
              </Badge>
              <div>
                <div className="mb-3.5 flex size-11 items-center justify-center rounded-xl bg-foreground text-white shadow-2xs transition-transform group-hover:scale-105">
                  <Terminal size={22} />
                </div>
                <h3 className="text-base font-bold text-foreground transition-colors group-hover:text-black">
                  Raw LaTeX Flow
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                  Direct .tex Monaco buffer for code purists and power users.
                  Full syntax control, custom macros, BibTeX styling, and
                  instant compilation in &lt;400ms.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-neutral-200/70 pt-3.5">
                <span className="font-mono text-xs font-medium text-neutral-700">
                  Launch Monaco Editor
                </span>
                <ArrowRight
                  size={18}
                  className="text-neutral-700 transition-transform group-hover:translate-x-1"
                />
              </div>
            </button>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-neutral-100/80 p-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-600">
                <Upload size={20} />
              </div>
              <div>
                <span className="block text-xs font-bold text-foreground">
                  Already have a resume or Overleaf project?
                </span>
                <span className="text-[11px] text-neutral-500">
                  Import a .tex file and open it in the raw editor.
                </span>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={onImport}
              className="h-auto shrink-0 rounded-xl border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shadow-2xs hover:bg-neutral-50"
            >
              Import .tex
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
