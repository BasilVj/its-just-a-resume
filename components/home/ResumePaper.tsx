import type { ResumePreview, ResumeSkills } from "@/types/resume"

const hasExperience = (preview: ResumePreview) => {
  return Boolean(preview.experience && preview.experience.roles.length > 0)
}

const hasSkills = (skills: ResumeSkills | undefined) => {
  return Boolean(skills && skills.line.trim())
}

export const ResumePaper = ({ preview }: { preview: ResumePreview }) => {
  const experience = hasExperience(preview) ? preview.experience : undefined
  const skills = hasSkills(preview.skills) ? preview.skills : undefined

  return (
    <div className="flex justify-center border-y border-neutral-100 bg-gradient-to-b from-neutral-50/50 to-neutral-50/90 px-5 py-2">
      <div className="relative flex h-[330px] w-full max-w-[285px] flex-col justify-between rounded-xl border border-neutral-200/90 bg-white p-4 shadow-paper transition-transform select-none group-hover:scale-[1.01]">
        <div className="flex flex-col gap-2">
          <div className="border-b border-neutral-200 pb-2 text-center">
            <span className="block text-[13px] font-bold tracking-tight text-foreground uppercase">
              {preview.name}
            </span>
            <span className="mt-0.5 block font-mono text-[7.5px] text-neutral-500">
              {preview.contact}
            </span>
          </div>

          {experience ? (
            <div className="space-y-1">
              <div className="flex items-center justify-between border-b border-neutral-900 pb-0.5">
                <span className="font-mono text-[8px] font-bold tracking-wider text-black uppercase">
                  {experience.label}
                </span>
                {experience.note ? (
                  <span className="font-mono text-[6.5px] text-neutral-400">
                    {experience.note}
                  </span>
                ) : null}
              </div>
              <div className="space-y-1 pt-0.5">
                {experience.roles.map((role) => (
                  <div key={`${role.title}-${role.dates}`}>
                    <div className="flex justify-between gap-2 font-mono text-[7.5px] font-semibold text-black">
                      <span className="min-w-0">{role.title}</span>
                      <span className="shrink-0 font-normal text-neutral-400">
                        {role.dates}
                      </span>
                    </div>
                    {role.bullets.map((bullet) => (
                      <p
                        key={bullet}
                        className="mt-0.5 text-[7px] leading-tight text-neutral-600"
                      >
                        • {bullet}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {skills ? (
            <div className="space-y-0.5 pt-1">
              <div className="border-b border-neutral-900 pb-0.5">
                <span className="font-mono text-[8px] font-bold tracking-wider text-black uppercase">
                  {skills.label}
                </span>
              </div>
              <p className="pt-0.5 font-mono text-[7px] leading-tight text-neutral-600">
                {skills.prefix ? (
                  <strong className="text-black">{skills.prefix} </strong>
                ) : null}
                {skills.line}
              </p>
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-between border-t border-dashed border-neutral-200 pt-1 font-mono text-[7.5px] text-neutral-400">
          <span>{preview.footerLeft}</span>
          <span className="font-medium text-emerald-700">
            {preview.footerRight}
          </span>
        </div>
      </div>
    </div>
  )
}
