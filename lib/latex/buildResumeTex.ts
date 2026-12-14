import type { GuidedDraft } from "@/types/guidedResume"

import {
  toResumeDocument,
  type ResumeTemplate,
} from "@/lib/latex/resumeDocument"
import { defaultResumeTemplate } from "@/lib/latex/templates/default"

export type { ResumeTemplate }

export const buildResumeTex = (
  draft: GuidedDraft,
  template: ResumeTemplate = defaultResumeTemplate
) => {
  return template.render(toResumeDocument(draft))
}
