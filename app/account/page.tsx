import type { Metadata } from "next"

import { AccountScreen } from "@/components/account/AccountScreen"

export const metadata: Metadata = {
  title: "Settings & Account — it's just a resume.",
  description: "Manage your account, profile, and subscription.",
}

export default function AccountPage() {
  return <AccountScreen />
}
