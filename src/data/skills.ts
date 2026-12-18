export type Level = 'Beginner' | 'Comfortable' | 'Strong'
export type Skill = { name: string; level: Level }
export type SkillGroup = { name: string; items: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    name: 'Frontend',
    items: [
      { name: 'HTML5', level: 'Comfortable' },
      { name: 'JavaScript', level: 'Comfortable' },
      { name: 'Bootstrap', level: 'Comfortable' },
      { name: 'React', level: 'Beginner' },
    ],
  },
  {
    name: 'Backend',
    items: [
      { name: 'PHP', level: 'Beginner' },
      { name: 'Node.js', level: 'Beginner' },
    ],
  },
  {
    name: 'Database',
    items: [
      { name: 'MySQL', level: 'Comfortable' },
      { name: 'MariaDB', level: 'Beginner' },
    ],
  },
  {
    name: 'Networking',
    items: [
      { name: 'Cisco Packet Tracer', level: 'Comfortable' },
      { name: 'VLAN configuration', level: 'Comfortable' },
      { name: 'Routing and switching', level: 'Comfortable' },
      { name: 'Network troubleshooting', level: 'Comfortable' },
    ],
  },
  {
    name: 'Development Tools',
    items: [
      { name: 'Visual Studio Code', level: 'Comfortable' },
      { name: 'Git', level: 'Comfortable' },
      { name: 'GitHub', level: 'Comfortable' },
      { name: 'XAMPP', level: 'Comfortable' },
    ],
  },
  {
    name: 'Design and Multimedia',
    items: [
      { name: 'Figma', level: 'Strong' },
      { name: 'Canva', level: 'Strong' },
      { name: 'Image and photo editing', level: 'Strong' },
      { name: 'Video editing', level: 'Strong' },
    ],
  },
]