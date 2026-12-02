export const plannedSections = [
  "journey",
  "projects",
  "github",
  "experiences",
  "competitions",
  "lab",
  "chess",
  "beyond",
  "library",
  "thoughts",
  "vision",
  "cv",
] as const;

export type PlannedSection = (typeof plannedSections)[number];

export function isPlannedSection(value: string): value is PlannedSection {
  return (plannedSections as readonly string[]).includes(value);
}
