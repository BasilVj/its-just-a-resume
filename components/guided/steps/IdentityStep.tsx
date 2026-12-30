"use client";

import { Globe } from "lucide-react";

import { useGuidedResume } from "@/context/GuidedResumeProvider";
import {
  GuidedField,
  StepIntro,
  guidedInputClass,
} from "@/components/guided/fields";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { GuidedIdentity } from "@/types/guidedResume";

const inputGroupClass =
  "h-auto rounded-lg border-neutral-200 bg-white shadow-none has-[[data-slot=input-group-control]:focus-visible]:border-emerald-600 has-[[data-slot=input-group-control]:focus-visible]:ring-emerald-500/20";

export const IdentityStep = () => {
  const { draft, setDraft, errors, clearError } = useGuidedResume();
  const identity = draft.identity;

  const update = (field: keyof GuidedIdentity, value: string) => {
    clearError(`identity.${field}`);
    setDraft((current) => ({
      ...current,
      identity: { ...current.identity, [field]: value },
    }));
  }

  return (
    <div>
      <StepIntro
        title="Let's start with your basics."
        description="These will appear in the high-density contact cluster typeset at the top of your resume."
      />
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <GuidedField
            label="Full Name"
            htmlFor="full-name"
            required
            error={errors["identity.fullName"]}
          >
            <Input
              id="full-name"
              value={identity.fullName}
              placeholder="e.g. Jane Doe"
              aria-invalid={Boolean(errors["identity.fullName"])}
              onChange={(event) => update("fullName", event.target.value)}
              className={`${guidedInputClass} font-medium`}
            />
          </GuidedField>
          <GuidedField
            label="Target Role / Headline"
            htmlFor="target-headline"
            required
            error={errors["identity.headline"]}
          >
            <Input
              id="target-headline"
              value={identity.headline}
              placeholder="e.g. Staff Distributed Systems Engineer"
              aria-invalid={Boolean(errors["identity.headline"])}
              onChange={(event) => update("headline", event.target.value)}
              className={`${guidedInputClass} font-medium`}
            />
          </GuidedField>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <GuidedField
            label="Email Address"
            htmlFor="email"
            required
            error={errors["identity.email"]}
          >
            <Input
              id="email"
              type="email"
              value={identity.email}
              placeholder="name@domain.com"
              aria-invalid={Boolean(errors["identity.email"])}
              onChange={(event) => update("email", event.target.value)}
              className={guidedInputClass}
            />
          </GuidedField>
          <GuidedField label="Phone Number" htmlFor="phone">
            <Input
              id="phone"
              type="tel"
              value={identity.phone}
              placeholder="+1 (555) 000-0000"
              onChange={(event) => update("phone", event.target.value)}
              className={guidedInputClass}
            />
          </GuidedField>
        </div>
        <GuidedField label="Location" htmlFor="location">
          <Input
            id="location"
            value={identity.location}
            placeholder="e.g. San Francisco, CA (or Remote)"
            onChange={(event) => update("location", event.target.value)}
            className={guidedInputClass}
          />
        </GuidedField>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <GuidedField label="Portfolio URL" htmlFor="portfolio">
            <InputGroup className={inputGroupClass}>
              <InputGroupAddon>
                <Globe className="size-4 text-neutral-400" />
              </InputGroupAddon>
              <InputGroupInput
                id="portfolio"
                value={identity.portfolio}
                placeholder="yourdomain.com"
                onChange={(event) => update("portfolio", event.target.value)}
                className="h-auto px-0 py-2.5 font-mono text-xs"
              />
            </InputGroup>
          </GuidedField>
          <GuidedField label="GitHub" htmlFor="github">
            <InputGroup className={inputGroupClass}>
              <InputGroupAddon>
                <GitHubIcon />
              </InputGroupAddon>
              <InputGroupInput
                id="github"
                value={identity.github}
                placeholder="github.com/username"
                onChange={(event) => update("github", event.target.value)}
                className="h-auto px-0 py-2.5 font-mono text-xs"
              />
            </InputGroup>
          </GuidedField>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <GuidedField label="LinkedIn Profile" htmlFor="linkedin">
            <InputGroup className={inputGroupClass}>
              <InputGroupAddon>
                <LinkedInIcon />
              </InputGroupAddon>
              <InputGroupInput
                id="linkedin"
                value={identity.linkedin}
                placeholder="linkedin.com/in/username"
                onChange={(event) => update("linkedin", event.target.value)}
                className="h-auto px-0 py-2.5 font-mono text-xs"
              />
            </InputGroup>
          </GuidedField>
        </div>
        <GuidedField label="Professional Summary" htmlFor="professional-summary">
          <Textarea
            id="professional-summary"
            rows={5}
            value={identity.summary ?? ""}
            placeholder="A short overview of your experience, strengths, and the kind of work you want to do."
            onChange={(event) => update("summary", event.target.value)}
            className={`${guidedInputClass} min-h-28 resize-none`}
          />
        </GuidedField>
      </div>
    </div>
  );
}

const GitHubIcon = () => {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 text-neutral-400"
      fill="currentColor"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12.02c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.75.81 1.2 1.84 1.2 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  );
}

const LinkedInIcon = () => {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4 text-neutral-400"
      fill="currentColor"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
    </svg>
  );
}
