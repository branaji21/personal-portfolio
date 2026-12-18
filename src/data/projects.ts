export type Project = {
  id: string
  title: string
  role: string
  summary: string
  tags: string[]
  image: string | null // null = designed placeholder, no fake screenshots
  note?: string
  highlights?: string[]
}

export const projects: Project[] = [
  {
    id: 'movie-website',
    title: 'Movie Website',
    role: 'Designer and developer (solo school project)',
    summary:
      'A movie website designed in Figma and built with HTML pages. It has category and page navigation, with no live search.',
    tags: ['HTML', 'Figma'],
    image: null,
    note: 'Source files no longer available.',
  },
  {
    id: 'hopeline',
    title:
      'HopeLine: A CLIP-Based Incident Reporting and ETA Monitoring System for LDRRMO Manolo Fortich',
    role: 'Documentor (capstone, team of four)',
    summary:
      'A capstone project for LDRRMO Manolo Fortich, defended and completed by a team of four. My part was the project documentation, including the User Manual.',
    tags: ['Capstone', 'Documentation'],
    image: null, // replaced by the User Manual cover once you upload it
  },
  {
    id: 'video-editing',
    title: 'Video Editing Work',
    role: 'Videographer and editor',
    summary:
      'Legacy of Rizal, a short documentary shot and edited alone in CapCut. Noli Me Tangere Character Portrayal, a school activity shot and edited alone in CapCut. Plus three personal video projects.',
    tags: ['CapCut', 'Video editing'],
    image: null,
        highlights: [
      'Legacy of Rizal: short documentary, shot and edited alone in CapCut.',
      'Noli Me Tangere Character Portrayal: school activity, shot and edited alone in CapCut. The title is provisional until you find the real one.',
      'Personal video projects (3).',
    ],
  },
]