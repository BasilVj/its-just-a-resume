"use client";

import { Plus, Sparkles, Trash2 } from "lucide-react";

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
} from "@/lib/guided-resume/draft";
import type { GuidedCustomSection, GuidedProject } from "@/types/guided-resume";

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
            <GuidedField
              label="Key Impact Description"
              htmlFor={`project-description-${project.id}`}
            >
              <Textarea
                id={`project-description-${project.id}`}
                rows={2}
                value={project.description}
                onChange={(event) =>
                  updateProject(project.id, {
                    description: event.target.value,
                  })
                }
                className={`${guidedInputClass} min-h-20 resize-none`}
              />
            </GuidedField>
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
            Add Another Project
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
