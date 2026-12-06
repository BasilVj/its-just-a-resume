import type { ReactNode } from "react";

import { GuidedResumeProvider } from "@/context/GuidedResumeProvider";

export default function CreateResumeLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <GuidedResumeProvider>{children}</GuidedResumeProvider>;
}
