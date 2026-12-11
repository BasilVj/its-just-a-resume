"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

import { useGuidedResume } from "@/context/GuidedResumeProvider";
import {
  GuidedField,
  StepIntro,
  guidedInputClass,
} from "@/components/guided/fields";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  createSkillCategory,
  removeById,
  updateById,
} from "@/lib/guided-resume/draft";

export const SkillsStep = () => {
  const { draft, setDraft, errors, clearError } = useGuidedResume();

  return (
    <div>
      <StepIntro
        title="Skills & Competencies."
        description="Categorized technical stack elements. These format automatically into ATS-parseable inline clusters."
      />
      <div className="space-y-6">
        {draft.skills.map((category, index) => (
          <SkillCategoryCard
            key={category.id}
            id={category.id}
            name={category.name}
            tags={category.tags}
            nameError={errors[`skills.${index}.name`]}
            tagsError={errors[`skills.${index}.tags`]}
            onNameChange={(name) => {
              clearError(`skills.${index}.name`);
              clearError("skills");
              setDraft((current) => ({
                ...current,
                skills: updateById(current.skills, category.id, { name }),
              }));
            }}
            onTagsChange={(tags) => {
              clearError(`skills.${index}.tags`);
              clearError("skills");
              setDraft((current) => ({
                ...current,
                skills: updateById(current.skills, category.id, { tags }),
              }));
            }}
            onRemove={() =>
              setDraft((current) => ({
                ...current,
                skills: removeById(current.skills, category.id),
              }))
            }
          />
        ))}
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            clearError("skills");
            setDraft((current) => ({
              ...current,
              skills: [...current.skills, createSkillCategory()],
            }));
          }}
          className="h-auto px-1 py-1 text-xs font-medium text-emerald-700 hover:bg-transparent hover:text-emerald-800"
        >
          <Plus />
          Add Custom Skill Category
        </Button>
      </div>
    </div>
  );
}

const SkillCategoryCard = ({
  id,
  name,
  tags,
  nameError,
  tagsError,
  onNameChange,
  onTagsChange,
  onRemove,
}: {
  id: string;
  name: string;
  tags: string[];
  nameError?: string;
  tagsError?: string;
  onNameChange: (name: string) => void;
  onTagsChange: (tags: string[]) => void;
  onRemove: () => void;
}) => {
  const [tagDraft, setTagDraft] = useState("");

  const commitTag = () => {
    const next = tagDraft.trim();
    if (!next || tags.includes(next)) {
      setTagDraft("");
      return;
    }
    onTagsChange([...tags, next]);
    setTagDraft("");
  }

  return (
    <article className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-4">
      <div className="mb-3 flex items-start justify-between gap-3">
        <GuidedField
          label="Category"
          htmlFor={`skill-category-${id}`}
          required
          error={nameError}
          className="min-w-0 flex-1"
        >
          <Input
            id={`skill-category-${id}`}
            value={name}
            placeholder="e.g. Languages"
            aria-invalid={Boolean(nameError)}
            onChange={(event) => onNameChange(event.target.value)}
            className={`${guidedInputClass} font-mono text-xs font-semibold tracking-wider uppercase`}
          />
        </GuidedField>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Remove category"
          onClick={onRemove}
          className="mt-6 text-neutral-400 hover:text-red-500"
        >
          <X />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 py-1 font-mono text-xs text-neutral-800"
          >
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={() => onTagsChange(tags.filter((item) => item !== tag))}
              className="text-neutral-400 hover:text-neutral-700"
            >
              <X className="size-2.5" />
            </button>
          </span>
        ))}
        <Input
          value={tagDraft}
          placeholder="Add tag"
          aria-label="Add tag"
          aria-invalid={Boolean(tagsError)}
          onChange={(event) => setTagDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              commitTag();
            }
          }}
          className="h-8 w-28 rounded-md border-dashed px-2.5 font-mono text-xs aria-invalid:border-solid aria-invalid:border-red-600 aria-invalid:ring-0 focus-visible:aria-invalid:border-red-600 focus-visible:aria-invalid:ring-0"
        />
      </div>
      {tagsError ? (
        <p className="mt-2 text-xs text-red-600">{tagsError}</p>
      ) : null}
    </article>
  );
}
