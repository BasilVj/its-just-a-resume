"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useGuidedResume } from "@/context/GuidedResumeProvider";
import { EducationStep } from "@/components/guided/steps/EducationStep";
import { ExperienceStep } from "@/components/guided/steps/ExperienceStep";
import { IdentityStep } from "@/components/guided/steps/IdentityStep";
import { ProjectsStep } from "@/components/guided/steps/ProjectsStep";
import { SkillsStep } from "@/components/guided/steps/SkillsStep";
import { validateStep } from "@/lib/guidedResume/schema";
import { buildResumeTex } from "@/lib/latex/buildResumeTex";
import { loadResume, newResume, saveResume } from "@/lib/resumeLibrary/storage";
import type { GuidedDraft } from "@/types/guidedResume";
import { clampStep } from "@/util/guidedResume";
import { resumeSections } from "@/data/resumeSections";
import { GuidedFormHeader } from "./GuidedFormHeader";
import { GuidedFormStepper } from "./GuidedFormStepper";

const renderStep = (step: number) => {
  switch (step) {
    case 1:
      return <IdentityStep />;
    case 2:
      return <ExperienceStep />;
    case 3:
      return <EducationStep />;
    case 4:
      return <SkillsStep />;
    case 5:
      return <ProjectsStep />;
    default:
      return null;
  }
};

export const GuidedFlow = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const resumeId = searchParams.get("id");
  const creating = useRef(false);
  const { draft, setDraft, setErrors, draftStatus, flushDraft } =
    useGuidedResume();
  const step = clampStep(draft.step);
  const meta = resumeSections[step - 1];
  const isLast = step === resumeSections.length;

  // functions to handle guided form steps

  const moveTo = (nextStep: number) => {
    setErrors({});
    setDraft((current) => ({
      ...current,
      prevStep: nextStep > 1 ? nextStep - 1 : null,
      step: nextStep,
    }));
  };

  const saveAndExit = () => {
    flushDraft();
    router.push("/");
  };

  const handleBack = () => {
    if (step <= 1) return;
    const target =
      draft.prevStep != null && draft.prevStep < step
        ? draft.prevStep
        : step - 1;
    moveTo(target);
  };

  const openInWorkspace = (next: GuidedDraft) => {
    if (!resumeId) return;
    flushDraft(next);
    const saved = loadResume(resumeId);
    if (!saved) return;
    saveResume({
      ...saved,
      draft: next,
      tex: buildResumeTex(next),
      status: "completed",
      updatedAt: Date.now(),
    });
    router.push(`/preview?id=${resumeId}`);
  };

  useEffect(() => {
    if (resumeId && loadResume(resumeId)?.kind === "form") return;
    if (creating.current) return;
    creating.current = true;
    const resume = newResume("form");
    saveResume(resume);
    router.replace(`/resume/form?id=${resume.id}`);
  }, [resumeId, router]);

  const handleSkip = () => {
    if (isLast) {
      openInWorkspace({
        ...draft,
        step,
        prevStep: step > 1 ? step - 1 : null,
      });
      return;
    }
    moveTo(step + 1);
  };

  const handleContinue = () => {
    const result = validateStep(step, draft);
    if (!result.success) {
      setDraft(result.draft);
      setErrors(result.errors);
      return;
    }

    if (isLast) {
      openInWorkspace({
        ...result.draft,
        step,
        prevStep: step > 1 ? step - 1 : null,
      });
      return;
    }

    setErrors({});
    setDraft({
      ...result.draft,
      prevStep: step,
      step: step + 1,
    });
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    event.preventDefault();
    flushDraft();
    router.push("/");
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="flex min-h-svh flex-col justify-between bg-[#f8f9fa] text-foreground">
      <GuidedFormHeader draftStatus={draftStatus} onSaveAndExit={saveAndExit} />

      <GuidedFormStepper
        step={step}
        isLast={isLast}
        meta={meta}
        onBack={handleBack}
        onSkip={handleSkip}
        onContinue={handleContinue}
        renderStep={renderStep}
      />

      <footer className="w-full py-4 text-center font-mono text-xs text-neutral-400">
        Zero layout breaks • Mathematically typeset via Tectonic engine
      </footer>
    </div>
  );
}
