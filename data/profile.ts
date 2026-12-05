export const profile = {
  fullName: "Daniel Carter",
  email: "d.carter@mit.edu",
  headline: "Principal Systems Architect",
  github: "github.com/dcarter-infra",
  linkedin: "linkedin.com/in/danielcarter",
}

export const profileInitials = profile.fullName
  .split(" ")
  .filter(Boolean)
  .slice(0, 2)
  .map((part) => part[0]?.toUpperCase() ?? "")
  .join("")
