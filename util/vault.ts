import { FREE_VAULT_CAP } from "@/data/pricing"

export const getVaultUsage = (count: number) => {
  const used = count
  const remaining = FREE_VAULT_CAP - used
  const usedPercent = Math.round((used / FREE_VAULT_CAP) * 100)
  return { used, remaining, usedPercent, cap: FREE_VAULT_CAP }
}
