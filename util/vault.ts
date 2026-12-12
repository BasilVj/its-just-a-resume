import { FREE_VAULT_CAP } from "@/data/pricing"
import { resumes } from "@/data/resumes"

export const getVaultUsage = (count = resumes.length) => {
  const used = count
  const remaining = FREE_VAULT_CAP - used
  const usedPercent = Math.round((used / FREE_VAULT_CAP) * 100)
  return { used, remaining, usedPercent, cap: FREE_VAULT_CAP }
}
