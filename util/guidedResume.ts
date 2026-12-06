import { resumeSections } from "@/data/resumeSections"; 

export const clampStep = (step: number) => {
  if (step < 1) return 1;
  if (step > resumeSections.length) return resumeSections.length;
  return step;
};
