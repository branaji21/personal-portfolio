export type ExperienceItem = {
  title: string
  kind: string
  place: string
  period?: string
  detail?: string
}

export const experience: ExperienceItem[] = [
  {
    title: 'ROTC Training',
    kind: 'Military training and leadership',
    place: '1003rd RCDG, Impalambong, Malaybalay, Bukidnon',
    period: 'May 2024 (1 month)',
    detail: 'Completed as an Advance ROTC graduate.',
  },
  {
    title: 'Zone Officer (Auditor)',
    kind: 'Community role',
    place: 'Zone Pinetree, Barangay Agusan Canyon',
  },
]