"use client";

import { GripVertical, Plus, Sparkles, Trash2, X } from "lucide-react";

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
import { Textarea } from "@/components/ui/textarea";
import {
  createCustomSection,
  createProject,
  removeById,
  updateById,
} from "@/lib/guidedResume/draft";
import type { GuidedCustomSection, GuidedProject } from "@/types/guidedResume";

export const ProjectsStep = () => {
  const { draft, setDraft, errors, clearError } = useGuidedResume();

  const updateProject = (id: string, patch: Partial<GuidedProject>) => {
    setDraft((current) => ({
      ...current,
      projects: updateById(current.projects, id, patch),
    }));
  }

  const updateSection = (id: string, patch: Partial<GuidedCustomSection>) => {
    setDraft((current) => ({
      ...current,
      customSections: updateById(current.customSections, id, patch),
    }));
  }

  return (
    <div>
      <StepIntro
        title="Projects & Open Source."
        description="Highlight notable systems, open-source maintainership, or custom publications."
      />
      <div className="space-y-6">
        {draft.projects.map((project, index) => (
          <article
            key={project.id}
            className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-5"
          >
            <div className="mb-3 flex justify-end">
              <Button
                type="button"
                variant="ghost"
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    projects: removeById(current.projects, project.id),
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
                label="Project Name"
                htmlFor={`project-name-${project.id}`}
                required
                error={errors[`projects.${index}.name`]}
              >
                <Input
                  id={`project-name-${project.id}`}
                  value={project.name}
                  placeholder="e.g. Distributed Key-Value Store"
                  aria-invalid={Boolean(errors[`projects.${index}.name`])}
                  onChange={(event) => {
                    clearError(`projects.${index}.name`);
                    clearError("projects");
                    updateProject(project.id, { name: event.target.value });
                  }}
                  className={`${guidedInputClass} font-medium`}
                />
              </GuidedField>
              <GuidedField
                label="Live Demo / Repo Link"
                htmlFor={`project-link-${project.id}`}
              >
                <Input
                  id={`project-link-${project.id}`}
                  value={project.link}
                  placeholder="github.com/repo"
                  onChange={(event) =>
                    updateProject(project.id, { link: event.target.value })
                  }
                  className={guidedMonoInputClass}
                />
              </GuidedField>
            </div>
            <GuidedField
              label="Tech Stack Used"
              htmlFor={`project-stack-${project.id}`}
              className="mb-4"
            >
              <Input
                id={`project-stack-${project.id}`}
                value={project.stack}
                placeholder="e.g. Rust, C++, Kubernetes"
                onChange={(event) =>
                  updateProject(project.id, { stack: event.target.value })
                }
                className={guidedInputClass}
              />
            </GuidedField>
            <div>
              <p className="mb-2 text-xs font-medium text-neutral-700">
                Key Impact (Impact Bullets)
              </p>
              <div className="space-y-2.5">
                {project.bullets.map((bullet, bulletIndex) => (
                  <div
                    key={`${project.id}-bullet-${bulletIndex}`}
                    className="flex items-start gap-2"
                  >
                    <GripVertical className="mt-2.5 size-4 text-neutral-300" />
                    <Input
                      value={bullet}
                      aria-label={`Bullet ${bulletIndex + 1}`}
                      onChange={(event) => {
                        const bullets = project.bullets.map(
                          (item, itemIndex) =>
                            itemIndex === bulletIndex
                              ? event.target.value
                              : item,
                        );
                        updateProject(project.id, { bullets });
                      }}
                      className={guidedInputClass}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Remove bullet"
                      onClick={() =>
                        updateProject(project.id, {
                          bullets: project.bullets.filter(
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
                  updateProject(project.id, {
                    bullets: [...project.bullets, ""],
                  })
                }
                className="mt-3 h-auto px-2.5 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
              >
                <Plus />
                Add Bullet Point
              </Button>
            </div>
          </article>
        ))}
        {draft.customSections.map((section) => (
          <article
            key={section.id}
            className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-xs font-medium tracking-wider text-neutral-500 uppercase">
                Custom section
              </span>
              <Button
                type="button"
                variant="ghost"
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    customSections: removeById(
                      current.customSections,
                      section.id,
                    ),
                  }))
                }
                className="h-auto px-2 py-1 text-xs text-neutral-400 hover:bg-transparent hover:text-red-500"
              >
                <Trash2 />
                Remove
              </Button>
            </div>
            <GuidedField
              label="Section Title"
              htmlFor={`custom-title-${section.id}`}
              className="mb-4"
            >
              <Input
                id={`custom-title-${section.id}`}
                value={section.title}
                placeholder="e.g. Publications"
                onChange={(event) =>
                  updateSection(section.id, { title: event.target.value })
                }
                className={`${guidedInputClass} font-medium`}
              />
            </GuidedField>
            <GuidedField label="Details" htmlFor={`custom-body-${section.id}`}>
              <Textarea
                id={`custom-body-${section.id}`}
                rows={3}
                value={section.body}
                onChange={(event) =>
                  updateSection(section.id, { body: event.target.value })
                }
                className={`${guidedInputClass} min-h-24 resize-none`}
              />
            </GuidedField>
          </article>
        ))}
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <AddEntryButton
            onClick={() => {
              clearError("projects");
              setDraft((current) => ({
                ...current,
                projects: [...current.projects, createProject()],
              }));
            }}
            className="w-auto px-4 py-2.5"
          >
            <Plus />
            Add Project
          </AddEntryButton>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setDraft((current) => ({
                ...current,
                customSections: [
                  ...current.customSections,
                  createCustomSection(),
                ],
              }))
            }
            className="h-auto rounded-xl border-neutral-200 px-4 py-2.5 text-xs font-medium text-neutral-700"
          >
            <Sparkles />
            Add Custom Section (Publications, Awards)
          </Button>
        </div>
      </div>
    </div>
  );
}
