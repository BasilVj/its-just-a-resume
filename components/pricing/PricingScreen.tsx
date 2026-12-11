import { BillingCadenceProvider } from "@/components/pricing/billing-cadence"
import { PricingFaq } from "@/components/pricing/PricingFaq"
import { PricingFooter } from "@/components/pricing/PricingFooter"
import { PricingHeader } from "@/components/pricing/PricingHeader"
import { ProPlanCard } from "@/components/pricing/ProPlanCard"
import { StarterPlanCard } from "@/components/pricing/StarterPlanCard"
import { VaultQuotaCard } from "@/components/pricing/VaultQuotaCard"
import { Separator } from "@/components/ui/separator"

export const PricingScreen = () => {
  return (
    <BillingCadenceProvider>
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <PricingHeader />
        <Separator className="bg-neutral-200/80" />

        <div className="mt-6 flex flex-col gap-6 sm:mt-8 sm:gap-8">
          <VaultQuotaCard />

          <section className="mx-auto grid w-full max-w-4xl grid-cols-1 items-stretch gap-6 md:grid-cols-2">
            <StarterPlanCard />
            <ProPlanCard />
          </section>

          <PricingFaq />

          <Separator className="mx-auto w-full max-w-4xl bg-neutral-200/80" />
          <PricingFooter />
        </div>
      </div>
    </BillingCadenceProvider>
  )
}
