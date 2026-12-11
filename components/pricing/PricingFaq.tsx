import {
  CircleHelp,
  CircleX,
  ClipboardCheck,
  History,
  type LucideIcon,
} from "lucide-react"

import { faqs, type FaqIcon } from "@/data/pricing"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const faqIcons: Record<FaqIcon, LucideIcon> = {
  help: CircleHelp,
  cancel: CircleX,
  history: History,
  ats: ClipboardCheck,
}

export const PricingFaq = () => {
  return (
    <section className="mx-auto mt-4 flex w-full max-w-4xl flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
          <span className="font-mono text-xs font-semibold tracking-wider text-neutral-700 uppercase">
            FAQ & Integrity Guarantee
          </span>
          <span className="font-mono text-xs text-neutral-400">
            Real answers without the fine print
          </span>
        </div>
        <Separator className="bg-neutral-200/80" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        {faqs.map((faq) => {
          const Icon = faqIcons[faq.icon]
          return (
            <Card
              key={faq.title}
              className="gap-2 rounded-2xl py-5 shadow-subtle ring-neutral-200/80 sm:py-6 [--card-spacing:--spacing(5)] sm:[--card-spacing:--spacing(6)]"
            >
              <CardHeader className="gap-2">
                <div className="flex items-center gap-2 text-foreground">
                  <Icon className="size-5 shrink-0 text-emerald-600" />
                  <CardTitle className="text-base font-semibold tracking-tight">
                    {faq.title}
                  </CardTitle>
                </div>
                <CardDescription className="pl-7 text-xs leading-relaxed text-neutral-600 md:text-sm">
                  {faq.body}
                </CardDescription>
              </CardHeader>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
