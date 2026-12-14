import { Suspense, type ReactNode } from "react";

import { GuidedResumeProvider } from "@/context/GuidedResumeProvider";

const CreateResumeLayout = ({
  children,
}: {
  children: ReactNode;
}) => {
  return (
    <Suspense fallback={null}>
      <GuidedResumeProvider>{children}</GuidedResumeProvider>
    </Suspense>
  );
}

export default CreateResumeLayout;

