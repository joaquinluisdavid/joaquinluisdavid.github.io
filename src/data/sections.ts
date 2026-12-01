export interface PageSection {
  id: string;
  label: string;
}

/** Single source for section order and navigation labels. */
export const pageSections = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
] as const satisfies readonly PageSection[];

export type SectionId = (typeof pageSections)[number]['id'];

export const sectionIds: readonly SectionId[] = pageSections.map((section) => section.id);

export function sectionMeta(id: SectionId): PageSection {
  return pageSections.find((section) => section.id === id)!;
}
