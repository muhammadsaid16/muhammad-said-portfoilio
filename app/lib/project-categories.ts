export type ProjectCategory =
  "all" | "full-stack" | "local-first" | "creative-tools";
export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "full-stack", label: "Full stack" },
  { id: "local-first", label: "Local first" },
  { id: "creative-tools", label: "Creative tools" },
];
export const categoriesByProject: Record<string, ProjectCategory[]> = {
  imessage: ["full-stack", "local-first"],
  "quran-cognitive-os": ["local-first"],
  naqla: ["local-first"],
  clinicbook: ["full-stack"],
  ruvren: ["local-first"],
  "kinetix-studio": ["creative-tools"],
  qestak: ["local-first"],
  sanad: ["local-first"],
  "atelier-os": ["local-first"],
  ledger: ["local-first"],
};
