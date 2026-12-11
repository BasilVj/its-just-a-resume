import type { ReactNode } from "react";

import { GuidedResumeProvider } from "@/context/GuidedResumeProvider";

const CreateResumeLayout = ({
  children,
}: {
  children: ReactNode;
}) => {
  return <GuidedResumeProvider>{children}</GuidedResumeProvider>;
}

export default CreateResumeLayout;

