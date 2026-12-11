"use client";

import { GripVertical, Plus, Trash2, X } from "lucide-react";

import { useGuidedResume } from "@/context/GuidedResumeProvider";
import {
  AddEntryButton,
  GuidedField,
  StepIntro,
  guidedInputClass,
  guidedMonoInputClass,
} from "@/components/guided/fields";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  createExperience,
  removeById,
  updateById,
} from "@/lib/guided-resume/draft";
import type { GuidedExperience } from "@/types/guided-resume";

export const ExperienceStep = () => {
  const { draft, setDraft, errors, clearError } = useGuidedResume();

  const update = (id: string, patch: Partial<GuidedExperience>) => {
    setDraft((current) => ({
      ...current,
      experience: updateById(current.experience, id, patch),
    }));
  }

  const addExperience = () => {
    clearError("experience");
    setDraft((current) => ({
      ...current,
      experience: [...current.experience, createExperience()],
    }));
  }

  return (
    <div>
      <StepIntro
        title="Work Experience."
        description="Lead with quantifiable outcomes. Our compiler formats high-density bullet alignments automatically."
      />
      <div className="space-y-6">
        {draft.experience.map((role, index) => (
          <article
            key={role.id}
            className="relative rounded-xl border border-neutral-200 bg-neutral-50/50 p-5"
          >
            <div className="mb-3 flex items-center justify-between border-b border-neutral-200/80 pb-3">
              <span className="font-mono text-xs font-medium tracking-wider text-neutral-500 uppercase">
                Role #{index + 1}
              </span>
              <Button
                type="button"
                variant="ghost"
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    experience: removeById(current.experience, role.id),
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
                label="Role Title"
                htmlFor={`role-title-${role.id}`}
                required
                error={errors[`experience.${index}.title`]}
              >
                <Input
                  id={`role-title-${role.id}`}
                  value={role.title}
                  aria-invalid={Boolean(errors[`experience.${index}.title`])}
                  onChange={(event) => {
                    clearError(`experience.${index}.title`);
                    clearError("experience");
                    update(role.id, { title: event.target.value });
                  }}
                  className={`${guidedInputClass} font-medium`}
                />
              </GuidedField>
              <GuidedField
                label="Company Name"
                htmlFor={`role-company-${role.id}`}
                required
                error={errors[`experience.${index}.company`]}
              >
                <Input
                  id={`role-company-${role.id}`}
                  value={role.company}
                  aria-invalid={Boolean(errors[`experience.${index}.company`])}
                  onChange={(event) => {
                    clearError(`experience.${index}.company`);
                    clearError("experience");
                    update(role.id, { company: event.target.value });
                  }}
                  className={`${guidedInputClass} font-medium`}
                />
              </GuidedField>
            </div>
            <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <GuidedField
                label="Location"
                htmlFor={`role-location-${role.id}`}
              >
                <Input
                  id={`role-location-${role.id}`}
                  value={role.location}
                  onChange={(event) =>
                    update(role.id, { location: event.target.value })
                  }
                  className={guidedInputClass}
                />
              </GuidedField>
              <GuidedField
                label="Date Range"
                action={
                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-neutral-500">
                    <Checkbox
                      checked={role.present}
                      onCheckedChange={(checked) =>
                        update(role.id, {
                          present: checked,
                          end: checked ? "" : role.end,
                        })
                      }
                    />
                    <span>Present role</span>
                  </label>
                }
              >
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    value={role.start}
                    placeholder="Start"
                    aria-label="Start date"
                    onChange={(event) =>
                      update(role.id, { start: event.target.value })
                    }
                    className={guidedMonoInputClass}
                  />
                  <Input
                    value={role.present ? "" : role.end}
                    placeholder={role.present ? "Present" : "End"}
                    aria-label="End date"
                    disabled={role.present}
                    onChange={(event) =>
                      update(role.id, { end: event.target.value })
                    }
                    className={guidedMonoInputClass}
                  />
                </div>
              </GuidedField>
            </div>
            <div>
              <p className="mb-2 text-xs font-medium text-neutral-700">
                Key Accomplishments (Impact Bullets)
              </p>
              <div className="space-y-2.5">
                {role.bullets.map((bullet, bulletIndex) => (
                  <div
                    key={`${role.id}-bullet-${bulletIndex}`}
                    className="flex items-start gap-2"
                  >
                    <GripVertical className="mt-2.5 size-4 text-neutral-300" />
                    <Input
                      value={bullet}
                      aria-label={`Bullet ${bulletIndex + 1}`}
                      onChange={(event) => {
                        const bullets = role.bullets.map((item, itemIndex) =>
                          itemIndex === bulletIndex ? event.target.value : item,
                        );
                        update(role.id, { bullets });
                      }}
                      className={guidedInputClass}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Remove bullet"
                      onClick={() =>
                        update(role.id, {
                          bullets: role.bullets.filter(
                            (_, itemIndex) => itemIndex !== bulletIndex,
                          ),
                        })
                      }
                      className="mt-1 text-neutral-400 hover:text-neutral-700"
                    >
                      <X />
                    </Button>
                  </div>
                ))}
              </div>
              <Button
                type="button"
                variant="ghost"
                onClick={() =>
                  update(role.id, { bullets: [...role.bullets, ""] })
                }
                className="mt-3 h-auto px-2.5 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
              >
                <Plus />
                Add Bullet Point
              </Button>
            </div>
          </article>
        ))}
        <AddEntryButton onClick={addExperience}>
          <Plus />
          Add Experience
        </AddEntryButton>
      </div>
    </div>
  );
}
