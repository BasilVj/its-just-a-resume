"use client";

import { Plus, Trash2 } from "lucide-react";

import { useGuidedResume } from "@/context/GuidedResumeProvider";
import {
  AddEntryButton,
  GuidedField,
  StepIntro,
  guidedInputClass,
  guidedMonoInputClass,
} from "@/components/guided/fields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  createEducation,
  removeById,
  updateById,
} from "@/lib/guided-resume/draft";
import type { GuidedEducation } from "@/types/guided-resume";

export const EducationStep = () => {
  const { draft, setDraft, errors, clearError } = useGuidedResume();

  const update = (id: string, patch: Partial<GuidedEducation>) => {
    setDraft((current) => ({
      ...current,
      education: updateById(current.education, id, patch),
    }));
  }

  return (
    <div>
      <StepIntro
        title="Education & Credentials."
        description="Universities, degrees, graduation years, and notable academic recognitions."
      />
      <div className="space-y-6">
        {draft.education.map((entry, index) => (
          <article
            key={entry.id}
            className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-5"
          >
            <div className="mb-3 flex justify-end">
              <Button
                type="button"
                variant="ghost"
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    education: removeById(current.education, entry.id),
                  }))
                }
                className="h-auto px-2 py-1 text-xs text-neutral-400 hover:bg-transparent hover:text-red-500"
              >
                <Trash2 />
                Remove
              </Button>
            </div>
            <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <GuidedField
                label="Degree / Certification"
                htmlFor={`degree-${entry.id}`}
                required
                error={errors[`education.${index}.degree`]}
              >
                <Input
                  id={`degree-${entry.id}`}
                  value={entry.degree}
                  placeholder="e.g. B.S. in Computer Science"
                  aria-invalid={Boolean(errors[`education.${index}.degree`])}
                  onChange={(event) => {
                    clearError(`education.${index}.degree`);
                    clearError("education");
                    update(entry.id, { degree: event.target.value });
                  }}
                  className={`${guidedInputClass} font-medium`}
                />
              </GuidedField>
              <GuidedField
                label="Institution / University"
                htmlFor={`institution-${entry.id}`}
                required
                error={errors[`education.${index}.institution`]}
              >
                <Input
                  id={`institution-${entry.id}`}
                  value={entry.institution}
                  placeholder="e.g. Stanford University"
                  aria-invalid={Boolean(
                    errors[`education.${index}.institution`],
                  )}
                  onChange={(event) => {
                    clearError(`education.${index}.institution`);
                    clearError("education");
                    update(entry.id, { institution: event.target.value });
                  }}
                  className={`${guidedInputClass} font-medium`}
                />
              </GuidedField>
            </div>
            <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              <GuidedField label="Graduation Year" htmlFor={`year-${entry.id}`}>
                <Input
                  id={`year-${entry.id}`}
                  value={entry.year}
                  placeholder="2018"
                  onChange={(event) =>
                    update(entry.id, { year: event.target.value })
                  }
                  className={guidedMonoInputClass}
                />
              </GuidedField>
              <GuidedField
                label="GPA / Honors (Optional)"
                htmlFor={`honors-${entry.id}`}
                className="md:col-span-2"
              >
                <Input
                  id={`honors-${entry.id}`}
                  value={entry.honors}
                  placeholder="e.g. Summa Cum Laude"
                  onChange={(event) =>
                    update(entry.id, { honors: event.target.value })
                  }
                  className={guidedInputClass}
                />
              </GuidedField>
            </div>
            <GuidedField
              label="Concentration or Relevant Highlights"
              htmlFor={`highlights-${entry.id}`}
            >
              <Input
                id={`highlights-${entry.id}`}
                value={entry.highlights}
                onChange={(event) =>
                  update(entry.id, { highlights: event.target.value })
                }
                className={guidedInputClass}
              />
            </GuidedField>
          </article>
        ))}
        <AddEntryButton
          onClick={() => {
            clearError("education");
            setDraft((current) => ({
              ...current,
              education: [...current.education, createEducation()],
            }));
          }}
        >
          <Plus />
          Add Education
        </AddEntryButton>
      </div>
    </div>
  );
}
