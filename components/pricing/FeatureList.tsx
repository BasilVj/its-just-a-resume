import type { LucideIcon } from "lucide-react"

import type { PricingFeature } from "@/data/pricing"

export const FeatureList = ({
  features,
  icon: Icon,
  listClassName,
  iconClassName,
  leadClassName,
}: {
  features: PricingFeature[]
  icon: LucideIcon
  listClassName: string
  iconClassName: string
  leadClassName: string
}) => {
  return (
    <ul className={listClassName}>
      {features.map((feature) => (
        <li key={feature.lead} className="flex items-start gap-3">
          <Icon className={iconClassName} />
          <span>
            {feature.rest ? (
              <>
                <strong className={leadClassName}>{feature.lead}</strong>
                {feature.rest}
              </>
            ) : (
              feature.lead
            )}
          </span>
        </li>
      ))}
    </ul>
  )
}
