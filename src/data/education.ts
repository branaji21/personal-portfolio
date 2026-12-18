export type Training = {
  title: string
  label: string
  date: string
  place: string
  organizer: string
  image?: string
}

export const education = {
  degree: 'Bachelor of Science in Information Technology',
  school: 'Northern Bukidnon State College, Institute for Computer Studies',
  period: '2023 to 2027 (expected), 4th year',
  // Paste your five relevant subjects here, one per line.
    subjects: [
    'Web Development / Web Systems',
    'Database Management Systems',
    'Object-Oriented Programming',
    'Systems Analysis and Design',
    'Capstone Project',
  ], 
  achievements: ['Advance ROTC graduate'],
}

export const technicalTraining: Training[] = [
  {
    title: 'Code-Lab Hands-On Program "Lead, Build, Connect"',
    label: 'Certificate of Participation',
    date: 'Sep 29, 2026',
    place: '1-hour online webinar via Google Meet',
    organizer: 'Ethel Programming Computer Programming Services',
    image: '/images/certificate-code-lab.jpg',
  },
]

export const otherTraining: Training[] = [
  {
    title: 'Successful Leadership Workshop and Seminar',
    label: 'Certificate of Participation',
    date: 'Aug 30, 2026',
    place: 'Midway White Beach Resort, Initao, Misamis Oriental',
    organizer: 'Municipality of Manolo Fortich',
    image: '/images/certificate-leadership.jpg',
  },
  
]
export const technicalTextOnly: string[] = [
  'The Next Digital Frontier (webinar), Sep 5, 2026',
  'DEVCON (BICT) 2026, Sep 24-25, 2026',
  'Introduction to Cyber Security (webinar), Nov 25, 2026',
]

// Other trainings shown as text only. Paste each one as a line, for example "Title, year".
export const textOnlyTraining: string[] = ['National Certificate II, Caregiving NC II, Nov 6, 2022',
  'Basic Nursing Skills Enhancement (BNSE), Sep 11, 2022',
  'Basic Life Support (BLS) and Standard First Aid (SFA), Aug 2026',
  'Free Time Management (webinar), Nov 25, 2026',
]