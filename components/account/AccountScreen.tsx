import { DataManagementCard } from "@/components/account/DataManagementCard"
import { PlanStatusCard } from "@/components/account/PlanStatusCard"
import { ProfileForm } from "@/components/account/ProfileForm"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export const AccountScreen = () => {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <header className="pb-6">
        <Badge
          variant="ghost"
          className="mb-3 h-auto gap-2 px-0 font-medium text-emerald-700"
        >
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Account & Preferences
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Settings & Account
        </h1>
        <p className="mt-2 text-sm text-neutral-500">
          Manage your account, profile, and subscription.
        </p>
      </header>
      <Separator className="bg-neutral-200/80" />

      <div className="mt-6 flex flex-col gap-5 sm:mt-8">
        <ProfileForm>
          <PlanStatusCard />
          <DataManagementCard />
        </ProfileForm>
      </div>
    </div>
  )
}
